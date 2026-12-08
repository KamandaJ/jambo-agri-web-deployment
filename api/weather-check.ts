import { get, put } from "@vercel/blob";
import type { IncomingMessage, ServerResponse } from "http";

type WeatherSource = {
  id: string;
  name: string;
  url: string;
  latestItems: { title: string; url: string }[];
  signature: string;
};

type WeatherChange = {
  sourceName: string;
  title: string;
  url: string;
  detectedAt: string;
};

type WeatherSnapshot = {
  checkedAt: string;
  lastChangeDetectedAt: string | null;
  latestChanges: WeatherChange[];
  sources: WeatherSource[];
};

type CheckRequest = IncomingMessage & {
  method?: string;
  headers: IncomingMessage["headers"];
};

type CheckResponse = ServerResponse;

const snapshotPath = "weather-monitor/latest.json";
const sources = [
  {
    id: "county-forecasts",
    name: "KMD county forecasts",
    url: "https://meteo.go.ke/our-products/county-forecasts/",
    path: "/our-products/county-forecasts/",
  },
  {
    id: "agrometeorological-bulletins",
    name: "KMD agrometeorological bulletins",
    url: "https://meteo.go.ke/our-products/dekadal-agrometeorological-bulletin/",
    path: "/our-products/dekadal-agrometeorological-bulletin/",
  },
] as const;

function sendJson(response: CheckResponse, statusCode: number, body: unknown) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

function hasBlobConfiguration() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  );
}

function decodeHtml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_match, code: string) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/&#x([\da-f]+);/gi, (_match, code: string) =>
      String.fromCodePoint(parseInt(code, 16))
    );
}

function extractPublications(html: string, listingPath: string) {
  const publications: { title: string; url: string }[] = [];
  const seenUrls = new Set<string>();
  const anchors =
    /<a\b[^>]*href=(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;

  for (const match of html.matchAll(anchors)) {
    const href = decodeHtml(match[2]);
    if (!href.startsWith(`${listingPath}`) || href === listingPath) continue;

    const url = new URL(href, "https://meteo.go.ke");
    if (url.origin !== "https://meteo.go.ke" || seenUrls.has(url.href)) {
      continue;
    }

    const anchorContent = match[3];
    const imageAlt = anchorContent.match(/\balt=(["'])(.*?)\1/i)?.[2];
    const title = decodeHtml(
      imageAlt ??
        anchorContent
          .replace(/<[^>]*>/g, " ")
          .replace(/&nbsp;/g, " ")
          .replace(/\s+/g, " ")
          .trim()
    ).trim();

    if (!title) continue;
    seenUrls.add(url.href);
    publications.push({ title, url: url.href });
  }

  return publications.slice(0, 6);
}

async function fetchSource(
  source: (typeof sources)[number]
): Promise<WeatherSource> {
  const response = await fetch(source.url, {
    headers: {
      Accept: "text/html",
      "User-Agent": "JamboAgriWeatherMonitor/1.0",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(
      `${source.name} returned HTTP ${response.status}.`
    );
  }

  const publications = extractPublications(await response.text(), source.path);
  if (publications.length === 0) {
    throw new Error(`Could not find current publications on ${source.name}.`);
  }

  return {
    id: source.id,
    name: source.name,
    url: source.url,
    latestItems: publications,
    signature: JSON.stringify(publications),
  };
}

async function getPreviousSnapshot(): Promise<WeatherSnapshot | null> {
  const blob = await get(snapshotPath, { access: "private", useCache: false });
  if (!blob || blob.statusCode !== 200 || !blob.stream) return null;

  const snapshot = JSON.parse(await new Response(blob.stream).text()) as
    | WeatherSnapshot
    | null;
  if (!snapshot || !Array.isArray(snapshot.sources)) {
    throw new Error("Stored weather-monitor data is invalid.");
  }

  return snapshot;
}

export default async function handler(
  request: CheckRequest,
  response: CheckResponse
) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  const cronSecret = process.env.CRON_SECRET;
  if (
    !cronSecret ||
    request.headers.authorization !== `Bearer ${cronSecret}`
  ) {
    return sendJson(response, 401, { error: "Unauthorized." });
  }

  if (!hasBlobConfiguration()) {
    console.error("Weather monitoring requires a connected Vercel Blob store.");
    return sendJson(response, 503, {
      error: "Weather monitoring storage is not configured.",
    });
  }

  try {
    const [previous, currentSources] = await Promise.all([
      getPreviousSnapshot(),
      Promise.all(sources.map(fetchSource)),
    ]);
    const checkedAt = new Date().toISOString();
    const changedSources = previous
      ? currentSources.filter((current) => {
          const previousSource = previous.sources.find(
            (source) => source.id === current.id
          );
          return previousSource?.signature !== current.signature;
        })
      : [];
    const latestChanges =
      changedSources.length > 0
        ? changedSources.flatMap((source) =>
            source.latestItems.slice(0, 3).map((item) => ({
              sourceName: source.name,
              title: item.title,
              url: item.url,
              detectedAt: checkedAt,
            }))
          )
        : previous?.latestChanges ?? [];
    const snapshot: WeatherSnapshot = {
      checkedAt,
      lastChangeDetectedAt:
        changedSources.length > 0
          ? checkedAt
          : previous?.lastChangeDetectedAt ?? null,
      latestChanges,
      sources: currentSources,
    };

    await put(snapshotPath, JSON.stringify(snapshot), {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });

    return sendJson(response, 200, {
      checkedAt: snapshot.checkedAt,
      changedSources: changedSources.map((source) => source.name),
      sourceCount: currentSources.length,
    });
  } catch (error) {
    console.error("Scheduled KMD update check failed.", error);
    return sendJson(response, 502, {
      error: "The scheduled KMD update check failed.",
    });
  }
}

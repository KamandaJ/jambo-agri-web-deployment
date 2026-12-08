import type { IncomingMessage, ServerResponse } from "http";

type KmdRequest = IncomingMessage & {
  method?: string;
};

type KmdResourceType = "county-forecast" | "agromet-bulletin";

const KMD_ORIGIN = "https://meteo.go.ke";
const allowedCounties = [
  "Baringo",
  "Bomet",
  "Bungoma",
  "Busia",
  "Elgeyo-Marakwet",
  "Embu",
  "Garissa",
  "Homa Bay",
  "Isiolo",
  "Kajiado",
  "Kakamega",
  "Kericho",
  "Kiambu",
  "Kilifi",
  "Kirinyaga",
  "Kisii",
  "Kisumu",
  "Kitui",
  "Kwale",
  "Laikipia",
  "Lamu",
  "Machakos",
  "Makueni",
  "Mandera",
  "Marsabit",
  "Meru",
  "Migori",
  "Mombasa",
  "Murang'a",
  "Nairobi",
  "Nakuru",
  "Nandi",
  "Narok",
  "Nyamira",
  "Nyandarua",
  "Nyeri",
  "Samburu",
  "Siaya",
  "Taita-Taveta",
  "Tana River",
  "Tharaka-Nithi",
  "Trans-Nzoia",
  "Turkana",
  "Uasin Gishu",
  "Vihiga",
  "Wajir",
  "West Pokot",
] as const;

export function getKmdSearchUrl(
  type: KmdResourceType,
  county?: string
): URL {
  const query =
    type === "county-forecast"
      ? `${county} County weekly weather forecast`
      : "agromet bulletin dekad";
  const url = new URL("/search/", KMD_ORIGIN);
  url.searchParams.set("query", query);
  return url;
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findArticlePath(html: string, section: string, county?: string) {
  const linkPattern =
    /href\s*=\s*(["'])(\/our-products\/[^"'#?\s]+\/?)\1/gi;
  const normalizedCounty = county ? normalize(county) : null;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(html)) !== null) {
    const path = match[2];
    if (!path.startsWith(section)) continue;

    const slug = path.slice(section.length).replace(/\//g, "");
    if (!slug) continue;
    if (normalizedCounty && !normalize(slug).includes(normalizedCounty)) {
      continue;
    }

    return `/${path.replace(/^\/+/, "").replace(/\/?$/, "/")}`;
  }

  return null;
}

export function findLatestCountyForecastPath(html: string, county: string) {
  return findArticlePath(
    html,
    "/our-products/county-forecasts/",
    county
  );
}

export function findLatestAgrometBulletinPath(html: string) {
  return findArticlePath(
    html,
    "/our-products/dekadal-agrometeorological-bulletin/"
  );
}

function sendJson(
  response: ServerResponse,
  statusCode: number,
  body: Record<string, string>
) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

export default async function handler(
  request: KmdRequest,
  response: ServerResponse
) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  const requestUrl = new URL(
    request.url ?? "/",
    "https://jambo-agri-web.vercel.app"
  );
  const typeValue = requestUrl.searchParams.get("type");
  const county = requestUrl.searchParams.get("county");
  const type: KmdResourceType | null =
    typeValue === "county-forecast" || typeValue === "agromet-bulletin"
      ? typeValue
      : null;
  const countyForForecast =
    type === "county-forecast"
      ? allowedCounties.find((knownCounty) => knownCounty === county)
      : undefined;

  if (
    !type ||
    (type === "county-forecast" && !countyForForecast)
  ) {
    return sendJson(response, 400, {
      error: "Choose a valid county forecast or agrometeorological bulletin.",
    });
  }

  const searchUrl = getKmdSearchUrl(type, countyForForecast);

  try {
    const result = await fetch(searchUrl, {
      headers: { Accept: "text/html", "User-Agent": "JamboAgriResources/1.0" },
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) {
      console.error(`KMD search returned HTTP ${result.status}.`);
      return sendJson(response, 502, {
        error: "The KMD resource listing is temporarily unavailable.",
      });
    }

    const html = await result.text();
    const path = countyForForecast
      ? findLatestCountyForecastPath(html, countyForForecast)
      : findLatestAgrometBulletinPath(html);

    if (path) {
      response.statusCode = 302;
      response.setHeader("Location", `https://meteo.go.ke${path}`);
      response.setHeader(
        "Cache-Control",
        "public, max-age=0, s-maxage=900, stale-while-revalidate=3600"
      );
      return response.end();
    }

    console.warn("No direct KMD post found; opening its official search results.");
    response.statusCode = 302;
    response.setHeader("Location", searchUrl.toString());
    response.setHeader("Cache-Control", "no-store");
    return response.end();
  } catch (error) {
    console.error("Could not retrieve the latest KMD resource.", error);
    return sendJson(response, 502, {
      error: "The KMD resource listing is temporarily unavailable.",
    });
  }
}

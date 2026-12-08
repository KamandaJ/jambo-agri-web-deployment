import type { IncomingMessage, ServerResponse } from "http";
import { KENYA_COUNTIES } from "../shared/counties";
import {
  findLatestAgrometBulletinPath,
  findLatestCountyForecastPath,
  getKmdSearchUrl,
  type KmdResourceType,
} from "../server/kmd-resources";

type KmdRequest = IncomingMessage & {
  method?: string;
};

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
      ? KENYA_COUNTIES.find((knownCounty) => knownCounty === county)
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

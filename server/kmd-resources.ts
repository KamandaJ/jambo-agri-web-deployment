export type KmdResourceType = "county-forecast" | "agromet-bulletin";

const KMD_ORIGIN = "https://meteo.go.ke";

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

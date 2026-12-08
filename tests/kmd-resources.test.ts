import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  findLatestAgrometBulletinPath,
  findLatestCountyForecastPath,
  getKmdSearchUrl,
} from "../server/kmd-resources";

describe("KMD resource lookup", () => {
  it("finds the newest matching forecast for the selected county", () => {
    const html = `
      <a href="/our-products/county-forecasts/mombasa-county-weekly-forecast/">
        Mombasa forecast
      </a>
      <a href="/our-products/county-forecasts/kirinyaga-county-weekly-forecast/">
        Kirinyaga forecast
      </a>`;

    assert.equal(
      findLatestCountyForecastPath(html, "Kirinyaga"),
      "/our-products/county-forecasts/kirinyaga-county-weekly-forecast/"
    );
    assert.equal(findLatestCountyForecastPath(html, "Nairobi"), null);
  });

  it("selects the first current dekadal bulletin result", () => {
    const html = `
      <a href="/our-products/dekadal-agrometeorological-bulletin/agromet-bulletin-dekad-33-2026/">
        Current bulletin
      </a>
      <a href="/our-products/dekadal-agrometeorological-bulletin/agromet-bulletin-dekad-32-2026/">
        Previous bulletin
      </a>`;

    assert.equal(
      findLatestAgrometBulletinPath(html),
      "/our-products/dekadal-agrometeorological-bulletin/agromet-bulletin-dekad-33-2026/"
    );
  });

  it("builds a county-specific official KMD search", () => {
    const url = getKmdSearchUrl("county-forecast", "Taita-Taveta");
    assert.equal(
      url.toString(),
      "https://meteo.go.ke/search/?query=Taita-Taveta+County+weekly+weather+forecast"
    );
  });
});

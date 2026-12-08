import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "wouter";

const counties = [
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
];

const countyPreferenceKey = "jambo-agri-county";

function getSavedCounty() {
  try {
    const savedCounty = window.localStorage.getItem(countyPreferenceKey);
    if (savedCounty && counties.includes(savedCounty)) return savedCounty;
  } catch (error) {
    console.warn("Could not read the saved county.", error);
  }

  return "Kirinyaga";
}

export default function CountySeasonalPlanner() {
  const [county, setCounty] = useState(getSavedCounty);

  function handleCountyChange(value: string) {
    setCounty(value);
    try {
      window.localStorage.setItem(countyPreferenceKey, value);
    } catch (error) {
      console.warn("Could not save the selected county.", error);
    }
  }

  const contactHref = `/contact?county=${encodeURIComponent(county)}`;

  return (
    <div className="rounded-3xl border border-primary/15 bg-card p-6 shadow-sm md:p-8">
      <div className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
        <div>
          <label
            htmlFor="planning-county"
            className="mb-2 block text-sm font-bold text-primary"
          >
            Choose your county
          </label>
          <select
            id="planning-county"
            value={county}
            onChange={(event) => handleCountyChange(event.target.value)}
            className="min-h-12 w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground"
          >
            {counties.map((countyName) => (
              <option key={countyName} value={countyName}>
                {countyName}
              </option>
            ))}
          </select>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            We remember this selection on your device when browser storage is
            available. We do not request GPS coordinates or send it to a
            forecast service.
          </p>
        </div>

        <div className="rounded-2xl bg-accent/60 p-5 md:p-6">
          <p className="mb-2 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-secondary">
            <MapPin aria-hidden="true" className="h-4 w-4" />
            Planning for {county} County
          </p>
          <h3 className="mb-3 font-serif text-2xl font-bold text-primary">
            Check local conditions before planting
          </h3>
          <ol className="mb-5 list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>
              Check the current Kenya Meteorological Department county forecast
              and seasonal bulletin for {county}.
            </li>
            <li>
              Compare the advisory with your field conditions and crop-specific
              guidance from a local extension officer.
            </li>
          </ol>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://meteo.go.ke/our-products/county-forecasts/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Open KMD county forecasts
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link
              href={contactHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-5 py-2 font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Ask about planting in {county}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

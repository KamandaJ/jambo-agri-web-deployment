import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "wouter";
import { KENYA_COUNTIES } from "@shared/counties";

const countyPreferenceKey = "jambo-agri-county";
const counties: readonly string[] = KENYA_COUNTIES;

export function getSavedCounty() {
  try {
    const savedCounty = window.localStorage.getItem(countyPreferenceKey);
    if (savedCounty && counties.includes(savedCounty)) return savedCounty;
  } catch (error) {
    console.warn("Could not read the saved county.", error);
  }

  return "Kirinyaga";
}

export function saveCountyPreference(county: string) {
  try {
    window.localStorage.setItem(countyPreferenceKey, county);
  } catch (error) {
    console.warn("Could not save the selected county.", error);
  }
}

export function getCountyForecastUrl(county: string) {
  const query = new URLSearchParams({
    type: "county-forecast",
    county,
  });
  return `/api/kmd-resource?${query.toString()}`;
}

interface CountySeasonalPlannerProps {
  county: string;
  onCountyChange: (county: string) => void;
}

export default function CountySeasonalPlanner({
  county,
  onCountyChange,
}: CountySeasonalPlannerProps) {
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
            onChange={(event) => onCountyChange(event.target.value)}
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
            available. Opening a KMD forecast link includes this county in its
            search; we do not request GPS coordinates.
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
              href={getCountyForecastUrl(county)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Find the latest {county} forecast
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

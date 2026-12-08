import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, CloudSun, RefreshCw } from "lucide-react";

interface WeatherSnapshot {
  checkedAt: string;
  lastChangeDetectedAt: string | null;
  latestChanges: {
    sourceName: string;
    title: string;
    url: string;
    detectedAt: string;
  }[];
  sources: {
    id: string;
    name: string;
    url: string;
    latestItems: { title: string; url: string }[];
  }[];
}

function formatEastAfricaTime(value: string) {
  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Nairobi",
  }).format(new Date(value));
}

export default function WeatherUpdateStatus() {
  const [snapshot, setSnapshot] = useState<WeatherSnapshot | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const isStale =
    snapshot !== null &&
    Date.now() - new Date(snapshot.checkedAt).getTime() > 36 * 60 * 60 * 1000;

  useEffect(() => {
    const controller = new AbortController();

    async function loadStatus() {
      try {
        const response = await fetch("/api/weather-status", {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        let result: unknown;
        try {
          result = await response.json();
        } catch {
          throw new Error("Weather update status is unavailable.");
        }

        if (!response.ok) {
          const errorMessage =
            typeof result === "object" &&
            result !== null &&
            "error" in result &&
            typeof result.error === "string"
              ? result.error
              : "Weather update status is unavailable.";
          throw new Error(
            errorMessage
          );
        }

        setSnapshot(result as WeatherSnapshot);
      } catch (error) {
        if (controller.signal.aborted) return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Weather update status is unavailable."
        );
      }
    }

    void loadStatus();
    return () => controller.abort();
  }, []);

  return (
    <section
      aria-labelledby="weather-update-status-heading"
      className="mb-10 rounded-2xl border border-primary/15 bg-card p-5 shadow-sm md:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
          <CloudSun aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2
            id="weather-update-status-heading"
            className="font-serif text-xl font-bold text-primary"
          >
            KMD forecast update checks
          </h2>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            Forecast and agrometeorological bulletin listings are checked once
            daily, around 6:00 AM East Africa Time. Vercel Hobby scheduling may
            run up to an hour later. Open KMD’s official pages for the full,
            current advisories.
          </p>

          {snapshot ? (
            <>
              <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                Last successful check:{" "}
                {formatEastAfricaTime(snapshot.checkedAt)} EAT
              </p>
              {isStale && (
                <p role="alert" className="mt-2 text-sm font-semibold text-destructive">
                  The latest scheduled check is overdue. Treat these links as
                  potentially outdated and open KMD for current advisories.
                </p>
              )}
              {snapshot.lastChangeDetectedAt && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Latest listing change detected:{" "}
                  {formatEastAfricaTime(snapshot.lastChangeDetectedAt)} EAT
                </p>
              )}
              {snapshot.latestChanges.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {snapshot.latestChanges.map((change) => (
                    <li key={`${change.detectedAt}-${change.url}`}>
                      Update detected in {change.sourceName}:{" "}
                      <a
                        href={change.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline underline-offset-2"
                      >
                        {change.title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  The first successful check records a baseline. Later checks
                  report changes to the published listing.
                </p>
              )}
              <ul className="mt-4 space-y-3">
                {snapshot.sources.map((source) => (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <RefreshCw
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                      {source.name}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </a>
                    <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
                      {source.latestItems.slice(0, 2).map((item) => (
                        <li key={item.url}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-border underline-offset-2 hover:text-primary"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p role="status" className="mt-3 text-sm text-muted-foreground">
              {errorMessage ||
                "The first scheduled check has not completed yet."}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

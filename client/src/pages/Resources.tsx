import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import headerImage from "@assets/generated_images/optimized/tissue_culture_header.jpg";
import CountySeasonalPlanner, {
  getCountyForecastUrl,
  getSavedCounty,
  saveCountyPreference,
} from "@/components/sections/CountySeasonalPlanner";
import WeatherUpdateStatus from "@/components/sections/WeatherUpdateStatus";
import FarmPlanningChecklist from "@/components/sections/FarmPlanningChecklist";
import SavedCropSummary from "@/components/sections/SavedCropSummary";
import { ArrowUpRight, BookOpenCheck, CloudSun, Sprout } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { KENYA_COUNTIES } from "@shared/counties";

const resources = [
  {
    category: "Weather and seasonal planning",
    title: "County weather forecasts",
    organization: "Kenya Meteorological Department",
    description:
      "Choose a county to open the latest weekly forecast published by KMD for that location.",
    href: "https://meteo.go.ke/our-products/county-forecasts/",
    getHref: getCountyForecastUrl,
    actionLabel: "Open latest county forecast",
    icon: CloudSun,
  },
  {
    category: "Weather and seasonal planning",
    title: "Agrometeorological bulletins",
    organization: "Kenya Meteorological Department",
    description:
      "Open KMD's latest ten-day agrometeorological bulletin, covering rainfall, soil moisture, crop conditions, and advisories.",
    href: "/api/kmd-resource?type=agromet-bulletin",
    actionLabel: "Open latest bulletin",
    icon: CloudSun,
  },
  {
    category: "Weather and seasonal planning",
    title: "Agrometeorology services",
    organization: "Kenya Meteorological Department",
    description:
      "Browse KMD's agrometeorology services and its current weather, climate, and agricultural forecast products.",
    href: "https://meteo.go.ke/Services/agrometeorology/",
    actionLabel: "Browse KMD services",
    icon: CloudSun,
  },
  {
    category: "Crop learning and extension material",
    title: "Agricultural research and crop guides",
    organization: "KALRO Knowledge Bank",
    description:
      "Explore agricultural research and crop information from the Kenya Agricultural and Livestock Research Organization.",
    href: "https://knowledgebank.kalro.org/",
    icon: BookOpenCheck,
  },
  {
    category: "Crop learning and extension material",
    title: "KALRO extension materials",
    organization: "KALRO e-Repository",
    description:
      "Browse KALRO extension publications and other agricultural research outputs.",
    href: "https://kalroerepository.kalro.org/communities/63471abd-f44c-43d6-b0ff-458469392ba4",
    icon: BookOpenCheck,
  },
  {
    category: "Planting material and plant health",
    title: "Plant health and phytosanitary services",
    organization: "Kenya Plant Health Inspectorate Service",
    description:
      "Find KEPHIS information on plant-health diagnostics, pest and disease management, quarantine, and phytosanitary services.",
    href: "https://www.kephis.go.ke/phytosanitary-services",
    actionLabel: "View plant-health services",
    icon: Sprout,
  },
  {
    category: "Planting material and plant health",
    title: "Seed certification and plant variety protection",
    organization: "Kenya Plant Health Inspectorate Service",
    description:
      "Review KEPHIS guidance on certified seed quality, seed testing, plant varieties, and breeders' rights.",
    href: "https://www.kephis.go.ke/seed-certification-services",
    actionLabel: "View seed information",
    icon: Sprout,
  },
];

const resourceCategories = Array.from(
  new Set(resources.map((resource) => resource.category))
);

const faqs = [
  {
    question: "How do I enquire about a crop?",
    answer:
      "Open the crop catalogue, choose a listed crop or variety, and use its enquiry link. Include your county, estimated quantity, and intended planting period so our team can respond with relevant availability information.",
  },
  {
    question: "Are all listed crops and varieties currently available?",
    answer:
      "No. The catalogue shows crops and varieties offered, but stock and lead times can change. Enquire about the exact crop, variety, quantity, and timing so the team can confirm the current position.",
  },
  {
    question: "How do I compare varieties?",
    answer:
      "On the crop catalogue, open a crop's comparison and select two or three varieties of that same crop. The comparison shows cited cultivar information when a reliable profile is available; it does not guarantee performance on a particular farm.",
  },
  {
    question: "Which crop or variety is right for my farm?",
    answer:
      "Suitability depends on local conditions such as county, elevation, soil, water access, market, and variety. Use current local information and consult an agricultural extension officer; you can also include your location in an enquiry.",
  },
  {
    question: "When should I plant?",
    answer:
      "Planting windows vary by location, crop, variety, and season. Check the latest Kenya Meteorological Department county forecast and agrometeorological bulletin, and seek local crop-specific advice rather than relying on a fixed national calendar.",
  },
  {
    question: "What should I confirm before paying for an order?",
    answer:
      "Ask for written confirmation of the crop and variety, quantity, current price, availability or lead time, propagation or seed-class details where applicable, delivery or collection arrangements and charges, and the terms for changes, cancellations, or damaged material. The website does not set those terms or take payment.",
  },
  {
    question: "Do you deliver, and what are the delivery costs?",
    answer:
      "Delivery or collection options and charges may depend on location, quantity, and availability. Include your county and requested quantity in the enquiry and ask the team to confirm the details before ordering.",
  },
  {
    question: "Where can I get detailed growing instructions?",
    answer:
      "The crop catalogue provides planning questions and links to KALRO resources. For exact spacing, inputs, planting dates, and variety-specific care, consult current local publications or an agricultural extension officer.",
  },
];

export default function Resources() {
  const [county, setCounty] = useState(getSavedCounty);

  function handleCountyChange(value: string) {
    setCounty(value);
    saveCountyPreference(value);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <PageHeader
          eyebrow="Learn and plan"
          title="Farmer Resources"
          description="Use current, authoritative information for local planning. Conditions and recommendations vary by location, crop, variety, and season."
          image={headerImage}
          imageAlt="Tissue culture plants growing in a nursery"
        />

        <section
          aria-labelledby="seasonal-updates-heading"
          className="container mx-auto px-4 py-12 md:px-6 md:py-16"
        >
          <SavedCropSummary />

          <div className="mb-8 max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
              Seasonal updates
            </p>
            <h2
              id="seasonal-updates-heading"
              className="mb-3 font-serif text-3xl font-bold text-primary md:text-4xl"
            >
              Find guidance by purpose
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              These links open the source organizations’ current information.
              Check the date and location covered by each advisory before using
              it to plan farm work.
            </p>
          </div>

          <div className="mb-10">
            <CountySeasonalPlanner
              county={county}
              onCountyChange={handleCountyChange}
            />
          </div>

          <WeatherUpdateStatus />

          <div className="mb-12">
            <FarmPlanningChecklist />
          </div>

          <div className="space-y-10">
            {resourceCategories.map((category) => (
              <section
                key={category}
                aria-labelledby={`resource-${category
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`}
              >
                <h3
                  id={`resource-${category
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`}
                  className="mb-4 font-serif text-2xl font-bold text-primary"
                >
                  {category}
                </h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {resources
                    .filter((resource) => resource.category === category)
                    .map((resource) => {
                      const {
                        title,
                        organization,
                        description,
                        href,
                        getHref,
                        actionLabel,
                        icon: Icon,
                      } = resource;
                      const cardClassName =
                        "group flex min-h-48 flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

                      if (title === "County weather forecasts") {
                        return (
                          <article key={title} className={cardClassName}>
                            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                              <Icon aria-hidden="true" className="h-5 w-5" />
                            </span>
                            <span className="mb-2 text-xs font-bold uppercase tracking-wider text-secondary">
                              {organization}
                            </span>
                            <span className="mb-2 flex items-center justify-between gap-3 font-serif text-xl font-bold text-primary">
                              {title}
                            </span>
                            <span className="leading-relaxed text-muted-foreground">
                              {description}
                            </span>
                            <label
                              htmlFor="forecast-county"
                              className="mb-2 mt-4 text-sm font-bold text-primary"
                            >
                              Select county
                            </label>
                            <select
                              id="forecast-county"
                              value={county}
                              onChange={(event) =>
                                handleCountyChange(event.target.value)
                              }
                              className="min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground"
                            >
                              {KENYA_COUNTIES.map((countyName) => (
                                <option key={countyName} value={countyName}>
                                  {countyName}
                                </option>
                              ))}
                            </select>
                            <a
                              href={getHref ? getHref(county) : href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2 font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                              Open latest {county} forecast
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            </a>
                            <span className="mt-auto pt-4 text-sm text-muted-foreground">
                              Official KMD source
                            </span>
                          </article>
                        );
                      }

                      return (
                        <a
                          key={title}
                          href={getHref ? getHref(county) : href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cardClassName}
                        >
                          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          </span>
                          <span className="mb-2 text-xs font-bold uppercase tracking-wider text-secondary">
                            {organization}
                          </span>
                          <span className="mb-2 flex items-center justify-between gap-3 font-serif text-xl font-bold text-primary">
                            {title}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </span>
                          <span className="flex-1 leading-relaxed text-muted-foreground">
                            {description}
                          </span>
                          <span className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm">
                            <span className="font-semibold text-primary">
                              {actionLabel ?? "Open official resource"}
                            </span>
                            <span className="text-muted-foreground">
                              Official source
                            </span>
                          </span>
                        </a>
                      );
                    })}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            External resources are provided for general planning. Follow the
            source’s current advisories and consult a local agricultural
            extension officer for crop- and variety-specific recommendations.
          </p>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="bg-muted/30 py-12 md:py-16"
        >
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
              Quick answers
            </p>
            <h2
              id="faq-heading"
              className="mb-8 font-serif text-3xl font-bold text-primary md:text-4xl"
            >
              Helpful FAQs
            </h2>
            <div className="space-y-3">
              {faqs.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group rounded-xl border border-border bg-card p-5 shadow-sm open:border-primary/30 sm:p-6"
                >
                  <summary className="min-h-11 cursor-pointer list-none rounded-sm pr-8 font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-4">
                      {question}
                      <span
                        aria-hidden="true"
                        className="text-xl leading-none text-secondary transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="pt-4 leading-relaxed text-muted-foreground">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-muted-foreground">
              Still have a question?{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Send our team an enquiry
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

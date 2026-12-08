import { ArrowRight, BadgeCheck, ClipboardList, GitCompareArrows, Sprout } from "lucide-react";
import { Link } from "wouter";

const steps = [
  {
    title: "Explore",
    description: "Browse crops and listed varieties.",
    icon: Sprout,
    href: "#crop-catalogue",
  },
  {
    title: "Compare",
    description: "Review varieties within one crop.",
    icon: GitCompareArrows,
    href: "#crop-catalogue",
  },
  {
    title: "Enquire",
    description: "Share your location, timing, and quantity.",
    icon: ClipboardList,
    href: "/contact",
  },
  {
    title: "Confirm details",
    description: "Get written confirmation before payment.",
    icon: BadgeCheck,
    href: "/contact",
  },
];

export default function PurchaseJourney({
  activeStep = 1,
}: {
  activeStep?: number;
}) {
  return (
    <nav aria-label="Customer journey" className="mb-10">
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map(({ title, description, icon: Icon, href }, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === activeStep;
          const content = (
            <span className="flex h-full items-start gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-accent text-primary"
                }`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-semibold text-primary">
                  <span className="text-xs font-bold text-secondary">
                    0{stepNumber}
                  </span>
                  {title}
                  {stepNumber < steps.length && (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-secondary"
                    />
                  )}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {description}
                </span>
              </span>
            </span>
          );
          const className = `rounded-xl border p-4 transition-colors ${
            isActive
              ? "border-primary/40 bg-accent/50 shadow-sm"
              : "border-border/70 bg-card hover:border-primary/25"
          }`;

          return (
            <li key={title}>
              {href.startsWith("#") ? (
                <a
                  href={href}
                  aria-current={isActive ? "step" : undefined}
                  className={`${className} block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={href}
                  aria-current={isActive ? "step" : undefined}
                  className={`${className} block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

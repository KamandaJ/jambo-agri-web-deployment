import { useEffect, useState } from "react";
import { Check, ClipboardCheck } from "lucide-react";

const checklistItems = [
  {
    id: "crop",
    label: "Choose a crop and variety that fit your intended market and use.",
  },
  {
    id: "local-guidance",
    label: "Check current local weather guidance and ask an extension officer.",
  },
  {
    id: "farm",
    label: "Assess water access, soil, site conditions, and planting space.",
  },
  {
    id: "supplier",
    label: "Confirm material type, batch details, quantity, and availability with the supplier.",
  },
  {
    id: "order",
    label: "Get price, lead time, delivery or collection, and order terms in writing.",
  },
];

const storageKey = "jambo-agri-planning-checklist";

function readChecklist() {
  try {
    const value = window.localStorage.getItem(storageKey);
    if (!value) return [] as string[];

    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch (error) {
    console.warn("Could not read the farm-planning checklist.", error);
    return [] as string[];
  }
}

export default function FarmPlanningChecklist() {
  const [completedItems, setCompletedItems] = useState<string[]>(readChecklist);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(completedItems));
    } catch (error) {
      console.warn("Could not save the farm-planning checklist.", error);
    }
  }, [completedItems]);

  function toggleItem(itemId: string) {
    setCompletedItems((current) =>
      current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId]
    );
  }

  return (
    <section
      aria-labelledby="farm-planning-checklist-heading"
      className="rounded-3xl border border-primary/15 bg-card p-6 shadow-sm md:p-8"
    >
      <div className="mb-5 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
          <ClipboardCheck aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-secondary">
            A practical farm-planning tool
          </p>
          <h2
            id="farm-planning-checklist-heading"
            className="font-serif text-2xl font-bold text-primary md:text-3xl"
          >
            Before you order or plant
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Use this checklist to prepare your questions. Your progress is saved
            only in this browser.
          </p>
        </div>
      </div>

      <p className="mb-4 text-sm font-semibold text-primary" aria-live="polite">
        {completedItems.length} of {checklistItems.length} planning checks
        complete
      </p>
      <ul className="space-y-2">
        {checklistItems.map((item) => {
          const isComplete = completedItems.includes(item.id);
          return (
            <li key={item.id}>
              <label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-border/70 bg-background p-3 transition-colors hover:border-primary/30">
                <input
                  type="checkbox"
                  checked={isComplete}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 accent-primary"
                />
                <span className="flex flex-1 items-start gap-2 text-sm leading-relaxed text-foreground sm:text-base">
                  {isComplete && (
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    />
                  )}
                  {item.label}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

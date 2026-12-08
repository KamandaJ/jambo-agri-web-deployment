import { BookmarkCheck } from "lucide-react";
import { Link } from "wouter";
import { useSavedCrops } from "@/hooks/use-saved-crops";

export default function SavedCropSummary() {
  const { savedCropIds } = useSavedCrops();

  return (
    <aside className="mb-10 flex flex-col gap-4 rounded-2xl border border-primary/15 bg-accent/40 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <div className="flex items-start gap-3">
        <BookmarkCheck
          aria-hidden="true"
          className="mt-1 h-5 w-5 shrink-0 text-primary"
        />
        <div>
          <h2 className="font-serif text-xl font-bold text-primary">
            Pick up where you left off
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {savedCropIds.length > 0
              ? `You have ${savedCropIds.length} saved ${
                  savedCropIds.length === 1 ? "crop" : "crops"
                } on this browser. Revisit your shortlist to compare options or continue an enquiry.`
              : "Save crops from the catalogue to keep a shortlist on this browser for your next visit."}
          </p>
        </div>
      </div>
      <Link
        href="/crops"
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {savedCropIds.length > 0 ? "View saved crops" : "Browse crops"}
      </Link>
    </aside>
  );
}

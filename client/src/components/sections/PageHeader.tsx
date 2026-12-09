import DataSaverImage from "@/components/ui/DataSaverImage";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  alignment?: "left" | "center";
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  alignment = "center",
}: PageHeaderProps) {
  const isCentered = alignment === "center";

  return (
    <header className="relative isolate overflow-hidden bg-primary py-16 md:py-20">
      {image && (
        <div className="absolute inset-0 -z-10">
          <DataSaverImage
            src={image}
            alt={imageAlt ?? ""}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-25 grayscale mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/75" />
        </div>
      )}
      <div className="pointer-events-none absolute -right-20 -top-32 z-0 h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-8 -top-20 z-0 h-56 w-56 rounded-full border border-white/10" />

      <div
        className={`container relative z-10 mx-auto px-4 md:px-6 ${
          isCentered ? "text-center" : ""
        }`}
      >
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/90">
          {eyebrow}
        </p>
        <h1
          className={`mb-5 font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {title}
        </h1>
        <p
          className={`text-lg leading-relaxed text-primary-foreground/85 md:text-xl ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      </div>
    </header>
  );
}

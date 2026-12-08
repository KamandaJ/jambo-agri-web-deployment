import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeatureCard from "@/components/ui/FeatureCard";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  MapPin,
  Microscope,
  Sprout,
  Users,
} from "lucide-react";
import { Link } from "wouter";
import DataSaverImage from "@/components/ui/DataSaverImage";

// Images
import bananaImg from "@assets/generated_images/optimized/fresh_banana_tree.jpg";
import potatoImg from "@assets/generated_images/optimized/healthy_potato_plant_close_up..jpg";
import coffeeImg from "@assets/generated_images/optimized/fresh_coffee_plant.jpg";

export default function Home() {
  const features = [
    {
      icon: CheckCircle2,
      title: "Planting materials",
      description: "Explore the crops and varieties shown in our catalogue, and ask about the details for each current batch."
    },
    {
      icon: Users,
      title: "Farmer-Centric",
      description: "Share your county, crop, variety, and plans so our team can respond to your enquiry."
    },
    {
      icon: Layers,
      title: "Crop selection",
      description: "Browse fruit, root and tuber, cash, specialty, and floriculture crops."
    },
    {
      icon: Sprout,
      title: "Local planning",
      description: "Use current weather and crop resources, and seek variety-specific advice from a local extension officer."
    }
  ];

  const crops = [
    { name: "Tissue Culture Bananas", image: bananaImg },
    { name: "Seed Potatoes", image: potatoImg },
    { name: "Tissue Culture Coffee", image: coffeeImg },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <Hero />

        <section
          aria-label="Jambo Agri highlights"
          className="border-y border-border/70 bg-card"
        >
          <div className="container mx-auto grid grid-cols-1 divide-y divide-border/70 px-4 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-6">
            {[
              {
                icon: MapPin,
                title: "Rooted in Mwea",
                description: "Locally based in Kirinyaga County",
              },
              {
                icon: Sprout,
                title: "A range of crops",
                description: "Planting materials for diverse farms",
              },
              {
                icon: BookOpenCheck,
                title: "Farmer-focused guidance",
                description: "Support with good growing practices",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-center gap-4 px-2 py-5 sm:px-5 md:justify-center md:py-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-base font-bold text-primary">
                    {title}
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-background py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-amber-300">
                Simple steps, local support
              </p>
              <h2 className="mb-3 font-serif text-3xl font-bold text-primary md:text-4xl">
                Your crop journey starts here
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Find planting materials, ask the right questions, and plan for
                your farm with helpful local resources.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  number: "01",
                  icon: Sprout,
                  title: "Explore crops",
                  description:
                    "Review listed varieties and compare sourced information within one crop.",
                  href: "/crops",
                  action: "Browse the crop catalogue",
                },
                {
                  number: "02",
                  icon: Users,
                  title: "Talk with our team",
                  description:
                    "Tell us what you are considering and ask about availability.",
                  href: "/contact",
                  action: "Send an enquiry",
                },
                {
                  number: "03",
                  icon: ClipboardCheck,
                  title: "Plan for your farm",
                  description:
                    "Find local forecasts and variety-specific guidance in our farmer resources.",
                  href: "/resources",
                  action: "Explore farmer resources",
                },
              ].map(({ number, icon: Icon, title, description, href, action }) => (
                <li
                  key={number}
                  className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg md:p-7"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold text-secondary">
                      {number}
                    </span>
                    <span className="rounded-xl bg-accent p-3 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-bold text-primary">
                    {title}
                  </h3>
                  <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  {href.startsWith("#") ? (
                    <a
                      href={href}
                      className="inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {action}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      {action}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Intro Section */}
        <section className="pt-6 md:pt-20 pb-20 md:pb-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <span className="text-secondary font-bold tracking-wider uppercase text-sm">Welcome to Jambo Agri Ltd.</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Planting materials for Kenyan farms
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established in May 2025 and based in Mwea, Kirinyaga County,
                Jambo Agri Ltd. offers planting materials across several crop
                groups. The catalogue shows listed crops and varieties; ask
                our team to confirm the propagation method, batch information,
                and current availability for a specific enquiry.
              </p>
            </div>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FeatureCard 
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  className="h-full"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-primary py-16 text-white md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
                From propagation to planting
              </p>
              <h2 className="mb-3 font-serif text-3xl font-bold text-white md:text-4xl">
                A thoughtful start for your farm
              </h2>
              <p className="text-lg leading-relaxed text-primary-foreground/80">
                Explore our planting materials and practical resources as you
                prepare for your next growing season.
              </p>
            </div>

            <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  icon: Microscope,
                  title: "Tissue culture",
                  description:
                    "Our planting materials are produced using tissue culture technology.",
                },
                {
                  icon: Sprout,
                  title: "Choose your crop",
                  description:
                    "Review the crops and varieties shown in our current catalogue.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Plan with care",
                  description:
                    "Pair crop-specific guidance with current local weather information.",
                },
              ].map(({ icon: Icon, title, description }, index) => (
                <li
                  key={title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold uppercase tracking-wider text-amber-300">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-bold text-white">
                    {title}
                  </h3>
                  <p className="leading-relaxed text-primary-foreground/80">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Crop Showcase */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-4">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Explore selected crops</h2>
                <p className="text-muted-foreground text-lg">
                  Review the crops and varieties in our catalogue, then ask
                  about current availability and verified product details.
                </p>
              </div>
              <Link
                href="/crops"
                className="group mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent md:mt-0"
              >
                Browse the crop catalogue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {crops.map((crop) => (
                <div
                  key={crop.name}
                  className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-primary/10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-colors duration-300 group-hover:from-black/85" />
                  <DataSaverImage
                    src={crop.image} 
                    alt={crop.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-5 md:p-6">
                    <h3 className="font-serif text-xl font-bold text-white md:text-2xl">{crop.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-24 bg-primary text-white relative overflow-hidden isolate">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-white/5 blur-3xl -z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-72 h-72 rounded-full bg-secondary/10 blur-3xl -z-10 pointer-events-none" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white">
              Planning your next planting?
            </h2>
            <p className="text-base md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed">
              Share your crop, variety, county, and timing with our team to
              check current availability and next steps.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-full bg-secondary px-10 text-lg font-bold text-white shadow-xl transition-all hover:-translate-y-1 hover:bg-secondary/90 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                Ask About Planting Materials
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

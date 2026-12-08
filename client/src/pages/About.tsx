import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import { MapPin, Target, Lightbulb, Sprout, Globe } from "lucide-react";
import DataSaverImage from "@/components/ui/DataSaverImage";
import labImage from "@assets/generated_images/optimized/tissue_culture_plants_in_a_nursery_hardening_shed..jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <PageHeader
          eyebrow="Our story"
          title="About Us"
          description="Rooted in Mwea, growing for Kenya. We are building a food-secure future through biotechnology."
          image={labImage}
          imageAlt="Tissue culture plants growing in a nursery"
          alignment="left"
        />

        {/* Mission & Vision */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
              <div className="space-y-6">
                <div className="h-12 w-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-primary">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower small, medium and large-scale farmers in Kirinyaga County and beyond by
                  providing access to affordable, high-quality tissue culture plant seedlings,
                  driving agricultural productivity and sustainable livelihoods.
                </p>
              </div>

              <div className="space-y-6">
                <div className="h-12 w-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-4">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-primary">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading provider of trusted planting solutions in Kenya, known for our quality, 
                  integrity, and unwavering commitment to farmer success.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Journey */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <DataSaverImage
                  src={labImage} 
                  alt="Tissue culture seedlings growing in a nursery"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-3xl border border-border/70 object-cover shadow-lg"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h2 className="font-serif text-4xl font-bold text-foreground">Our Journey</h2>
                <div className="w-20 h-1 bg-secondary rounded-full" />
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Jambo Agri Ltd. was established in May 2025 and is based in
                  Mwea, Kirinyaga County. We bring together a crop catalogue,
                  planting-material enquiries, and links to agricultural
                  planning resources.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The catalogue lists planting materials and varieties. For
                  each enquiry, customers can ask about the specific product,
                  propagation method, batch documentation, and local guidance
                  relevant to their farm.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Why Choose Jambo Agri?</h2>
              <p className="text-muted-foreground text-lg">
                We combine scientific precision with local understanding to deliver results.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
              {[
                {
                  icon: MapPin,
                  title: "Local Presence",
                  text: "Jambo Agri is based in Mwea, Kirinyaga County. Crop suitability still depends on the selected variety and farm conditions."
                },
                {
                  icon: Sprout,
                  title: "Product information",
                  text: "Ask our team about the propagation method, identity, handling stage, and available batch documentation for the planting material you are considering."
                },
                {
                  icon: Lightbulb,
                  title: "Farmer Education",
                  text: "We share planning resources and encourage farmers to seek crop- and variety-specific guidance from a local agricultural extension officer."
                },
                {
                  icon: Globe,
                  title: "Careful farm planning",
                  text: "Weather, soil, water access, and management affect crop performance. Review current local advisories before making planting decisions."
                },
              ].map((item, i) => (
                <div key={i} className="group rounded-2xl border border-border/70 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

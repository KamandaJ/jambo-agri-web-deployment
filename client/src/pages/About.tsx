import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import { MapPin, Target, Lightbulb, Sprout, Globe } from "lucide-react";
import labImage from "@assets/generated_images/optimized/tissue_culture_plants_in_a_nursery_hardening_shed..jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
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
                <img 
                  src={labImage} 
                  alt="Jambo Agri Lab" 
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-3xl border border-border/70 object-cover shadow-lg"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h2 className="font-serif text-4xl font-bold text-foreground">Our Journey</h2>
                <div className="w-20 h-1 bg-secondary rounded-full" />
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Jambo Agri Ltd. was established in May 2025 to address the challenges faced by farmers within Kenya and Africa.
                  We saw the struggle with low-yielding, disease-prone planting materials and knew there was a better way.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  By harnessing tissue culture technology, we provide a solid foundation for a more prosperous and food-secure community. 
                  We are not just a business; we are a solution born from the soil of Kirinyaga.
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: MapPin,
                  title: "Local Presence",
                  text: "We are based in Mwea, Kirinyaga County where there is conducive climatic conditions which favor the development of most crop varieties. "
                },
                {
                  icon: Sprout,
                  title: "Uncompromising Quality",
                  text: "Our laboratory tissue culture process ensures every plant is genetically uniform, free from pests and diseases, and has a vigorous adaptive growth potential anywhere within Kenya and Africa."
                },
                {
                  icon: Lightbulb,
                  title: "Farmer Education",
                  text: "We believe in knowledge transfer. We offer guidance on best agronomic practices for our plant seedlings."
                },
                {
                  icon: Globe,
                  title: "Environmental Stewardship",
                  text: "We specialize mostly in banana seedlings which are favorable in all climatic changes and contribute to carbon crediting."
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

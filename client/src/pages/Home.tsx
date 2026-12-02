import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeatureCard from "@/components/ui/FeatureCard";
import { CheckCircle2, Sprout, Layers, Users, ArrowRight, MapPin, BookOpenCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

// Images
import bananaImg from "@assets/generated_images/fresh_banana_tree.png";
import potatoImg from "@assets/generated_images/healthy_potato_plant_close_up..png";
import coffeeImg from "@assets/generated_images/fresh_coffee_plant.png";

export default function Home() {
  const features = [
    {
      icon: CheckCircle2,
      title: "Premium Quality",
      description: "Disease-free, high-yielding tissue culture plant seedlings from our biological laboratories."
    },
    {
      icon: Users,
      title: "Farmer-Centric",
      description: "Tailored solutions and hands-on support specifically designed for small, medium and large-scale farmers."
    },
    {
      icon: Layers,
      title: "Wide Variety",
      description: "Specializing in Bananas, Potatoes, Pineapples, Cassavas, Pyrethrum, and more."
    },
    {
      icon: Sprout,
      title: "Expert Support",
      description: "From our laboratories to your field, we're with you every step of the way."
    }
  ];

  const crops = [
    { name: "Tissue Culture Bananas", image: bananaImg },
    { name: "Certified Potatoes", image: potatoImg },
    { name: "Tissue Culture Coffee", image: coffeeImg },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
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

        {/* Intro Section */}
        <section className="pt-6 md:pt-20 pb-20 md:pb-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <span className="text-secondary font-bold tracking-wider uppercase text-sm">Welcome to Jambo Agri Ltd.</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Revolutionizing Farming in Kenya
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Established in May 2025, in the heart of Mwea, Kenya is an agricultural hub where 
                we are dedicated to empowering farmers. We specialize in producing 
                superior, disease-free planting materials using state-of-the-art tissue culture technology.
                Based in Mwea, Kenya, we are committed to your growth.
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

        {/* Crop Showcase */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-4">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our High-Yielding Crops</h2>
                <p className="text-muted-foreground text-lg">
                  Scientifically developed for maximum resistance and productivity.
                </p>
              </div>
              <Link
                href="/crops"
                className="group mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent md:mt-0"
              >
                View All Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {crops.map((crop, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-primary/10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-colors duration-300 group-hover:from-black/85" />
                  <img 
                    src={crop.image} 
                    alt={crop.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-5 md:p-6">
                    <h3 className="font-serif text-xl font-bold text-white md:text-2xl">{crop.name}</h3>
                  </div>
                </motion.div>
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
              Ready to transform your harvest?
            </h2>
            <p className="text-base md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed">
              Get in touch with our team to find the perfect planting materials for your farm.
              Success starts with the right seed.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-full bg-secondary px-10 text-lg font-bold text-white shadow-xl transition-all hover:-translate-y-1 hover:bg-secondary/90 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                Get a Free Consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

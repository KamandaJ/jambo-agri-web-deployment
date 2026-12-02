import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import { Check } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Reuse images
import bananaImg from "@assets/generated_images/optimized/fresh_banana_tree.jpg";
import bananaImg2 from "@assets/generated_images/optimized/banana_seedling.jpg";
import potatoImg from "@assets/generated_images/optimized/healthy_potato_plant_close_up..jpg";
import pineappleImg from "@assets/generated_images/optimized/healthy_pineapple_plant_close_up..jpg";
import cassavaImg from "@assets/generated_images/optimized/cassava_plant.jpg";
import pyrethrumImg from "@assets/generated_images/optimized/healthy_pyrethrum_flowers_close_up..jpg";
import coffeeImg from "@assets/generated_images/optimized/fresh_coffee_plant.jpg";
import roseflowerImg from "@assets/generated_images/optimized/rose_flower.jpg";
import sweetpotatoImg from "@assets/generated_images/optimized/sweet_potato_vines.jpg";

export default function Crops() {
  const crops = [
    {
      id: "bananas-1",
      name: "Tissue Culture Bananas",
      image: bananaImg,
      description: "Our tissue culture bananas are our flagship product, known for their rapid growth and disease resistance.",
      varieties: ["Grand Nain", "William", "FIA 17", "FHIA 18"],
      benefits: [
        "Free from pests and diseases",
        "Uniform growth and maturity",
        "Higher yield per acre",
        "Early maturity compared to suckers"
      ],
      isDoubleBanana: true
    },
    {
      id: "coffee",
      name: "Tissue Culture Coffee",
      image: coffeeImg,
      description: "High-yielding and disease-resistant coffee plantlets ideal for both smallholder and commercial farmers.",
      varieties: ["SL28", "SL34", "Batian"],
      benefits: [
        "Enhanced resistance to Coffee Leaf Rust",
        "Uniform plant size and growth",
        "Higher yield potential",
        "Improved cup quality"
      ]
    },
    {
      id: "potatoes",
      name: "Certified Seed Potatoes",
      image: potatoImg,
      description: "Clean, high-quality seed potatoes developed to resist bacterial wilt and viral infections common in the region.",
      varieties: ["Shangi", "Dutch Robjin", "Unica"],
      benefits: [
        "Virus-free planting material",
        "High vigor and storability",
        "Excellent tuber formation",
        "Adaptable to various soil types"
      ]
    },
    {
      id: "sweetpotatoes",
      name: "Sweet Potato Vines",
      image: sweetpotatoImg,
      description: "Disease-free sweet potato vines that ensure healthy growth and high yields for food security and commercial purposes.",
      varieties: ["SPK 004", "Kemb 10"],
      benefits: [
        "Free from Sweet Potato Virus Disease (SPVD)",
        "High yield potential",
        "Good storage roots quality",
        "Resistant to common pests"
      ] 
    },
    {
      id: "pineapples",
      name: "Elite Pineapples",
      image: pineappleImg,
      description: "Sweet, juicy, and uniform pineapple plantlets perfect for commercial farming.",
      varieties: ["Smooth Cayenne", "MD2"],
      benefits: [
        "Uniform flowering and fruiting",
        "Sweet fruit with good shelf life",
        "Vigorous root system",
        "Reduced crop cycle time"
      ]
    },
    {
      id: "cassava",
      name: "Improved Cassava",
      image: cassavaImg,
      description: "Drought-tolerant and high-yielding cassava varieties, perfect for food security and industrial use.",
      varieties: ["Tajirika", "Kibandameno"],
      benefits: [
        "High resistance to Cassava Mosaic Disease",
        "Early maturity (8-10 months)",
        "High starch content",
        "Excellent cooking quality"
      ]
    },
    {
      id: "pyrethrum",
      name: "Pyrethrum Seedlings",
      image: pyrethrumImg,
      description: "High-pyrethrin content clones for the revival of the pyrethrum industry.",
      varieties: ["P4", "Ks/75/12"],
      benefits: [
        "High flower yield per acre",
        "High pyrethrin content (>1.6%)",
        "Rapid establishment in the field",
        "Continuous flowering"
      ]
    },
    {
      id: "roseflowers",
      name: "Tissue Culture Rose Flowers",
      image: roseflowerImg,
      description: "Vibrant and healthy rose plants ideal for floriculture businesses and ornamental gardening.",
      varieties: ["Red Naomi", "Vendela", "Akito"],
      benefits: [
        "Uniform flower size and color",
        "Long vase life",
        "Disease-free planting material",
        "Fast growth and blooming"
      ]
    }
  ];
  const [selectedCrop, setSelectedCrop] = useState<(typeof crops)[number] | null>(
    null
  );

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        <PageHeader
          eyebrow="Grown with care"
          title="Our Crops"
          description="Explore quality planting materials selected to support productive farms across Kenya."
        />

        <section className="container mx-auto px-4 py-12 md:px-6 md:py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="mb-3 font-serif text-3xl font-bold text-primary md:text-4xl">
              Find the right crop for your farm
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Browse available varieties and compare their key benefits. Contact
              us to discuss your requirements.
            </p>
          </div>

          <Dialog
            open={selectedCrop !== null}
            onOpenChange={(open) => {
              if (!open) setSelectedCrop(null);
            }}
          >
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {crops.map((crop, index) => (
                <article
                  key={crop.id}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {crop.isDoubleBanana ? (
                      <div className="grid h-full grid-cols-2 gap-1">
                        <img
                          src={bananaImg2}
                          alt="Tissue culture banana seedlings"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <img
                          src={crop.image}
                          alt="Banana plants growing in a field"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <img
                        src={crop.image}
                        alt={crop.name}
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="mb-2 font-serif text-2xl font-bold text-primary">
                      {crop.name}
                    </h2>
                    <p className="mb-5 leading-relaxed text-muted-foreground">
                      {crop.description}
                    </p>

                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-foreground">
                        Available varieties
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {crop.varieties.map((variety) => (
                          <span
                            key={variety}
                            className="rounded-full border border-primary/10 bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
                          >
                            {variety}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View benefits for ${crop.name}`}
                      onClick={() => setSelectedCrop(crop)}
                      className="mt-5 flex w-full items-center gap-2 border-t border-border py-4 text-left text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Check className="h-4 w-4 shrink-0" />
                      View key benefits
                    </button>

                    <div className="mt-auto pt-6">
                      <Link
                        href="/contact"
                        className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-primary px-8 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Order {crop.name}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border-border bg-card p-6 sm:p-8">
              {selectedCrop && (
                <>
                  <DialogHeader className="pr-8">
                    <DialogTitle className="font-serif text-2xl font-bold text-primary">
                      {selectedCrop.name} benefits
                    </DialogTitle>
                    <DialogDescription>
                      Key benefits of this crop’s planting materials.
                    </DialogDescription>
                  </DialogHeader>
                  <ul className="space-y-3">
                    {selectedCrop.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 rounded-xl bg-accent/50 p-3 text-sm leading-relaxed text-foreground sm:text-base"
                      >
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </DialogContent>
          </Dialog>
        </section>
        {/* Catalog CTA */}
        <div className="bg-muted/30 py-20 mt-12">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Don't see what you're looking for?</h2>
            <p className="text-muted-foreground mb-8">
              We are constantly expanding our variety. Contact us to inquire about specific crops or custom tissue culture propagation services.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary px-8 font-medium text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Contact for Custom Orders
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

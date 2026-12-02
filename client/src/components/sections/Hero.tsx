import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/optimized/hero_image_of_a_lush_banana_plantation_with_a_smiling_farmer_in_kenya..jpg";

export default function Hero() {
  return (
    <div className="relative h-[84svh] min-h-[540px] w-full overflow-hidden md:h-[86vh] md:min-h-[620px]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Lush banana plantation in Kenya"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 h-full flex flex-col justify-center py-8 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
            Established in Mwea, growing for Kenya
          </div>
          
          <h1 className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Cultivating Prosperity, <br />
            <span className="text-secondary">One Plant at a Time.</span>
          </h1>
          
          <p className="max-w-xl text-lg leading-relaxed text-gray-200 md:text-xl">
            High-quality tissue culture plants for small, medium and large scale farmers.
            Our focus is on empowering farmers with the tools for success.
            Higher yields, resilient crops, and greater profits.
            Based in Mwea, we are your neighbors, and we are committed to your growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/crops"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/10 bg-primary px-8 text-lg text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              View Our Crops
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 text-lg text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              Contact Us Today
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

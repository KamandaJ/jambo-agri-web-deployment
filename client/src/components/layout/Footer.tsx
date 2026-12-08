import { ArrowUpRight, Leaf, Mail, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.35fr_0.75fr_1fr] md:gap-12 md:py-16">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-amber-300">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">
                Jambo Agri Ltd.
              </span>
            </div>
            <p className="max-w-sm leading-relaxed text-primary-foreground/80">
              Based in Mwea, connecting farmers with crop information,
              planting-material enquiries, and local planning resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="block py-1 text-primary-foreground/80 transition-colors hover:text-amber-300 focus-visible:text-amber-300">Home</Link></li>
              <li><Link href="/about" className="block py-1 text-primary-foreground/80 transition-colors hover:text-amber-300 focus-visible:text-amber-300">About Us</Link></li>
              <li><Link href="/crops" className="block py-1 text-primary-foreground/80 transition-colors hover:text-amber-300 focus-visible:text-amber-300">Our Crops</Link></li>
              <li><Link href="/resources" className="block py-1 text-primary-foreground/80 transition-colors hover:text-amber-300 focus-visible:text-amber-300">Farmer Resources</Link></li>
              <li><Link href="/contact" className="block py-1 text-primary-foreground/80 transition-colors hover:text-amber-300 focus-visible:text-amber-300">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Get in touch</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin className="h-5 w-5 shrink-0 text-amber-300" />
                <span>Mwea, Kenya</span>
              </div>

              <a
                href="mailto:jamboagrilimited@gmail.com"
                className="group flex items-center gap-3 text-primary-foreground/80 transition-colors hover:text-white"
              >
                <Mail className="h-5 w-5 shrink-0 text-amber-300" />
                <span className="break-all">jamboagrilimited@gmail.com</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <Link
                href="/contact#contact-form"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-secondary hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                Send us a message
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-6 text-center text-sm text-primary-foreground/60">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Jambo Agri Ltd. All rights reserved.</p>
            <Link
              href="/privacy"
              className="rounded-sm underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Privacy notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

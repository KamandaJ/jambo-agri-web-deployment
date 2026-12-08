import { Link, useLocation } from "wouter";
import { Download, Gauge, Menu, X, Leaf } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useDataSaver } from "@/contexts/DataSaverContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { enabled: dataSaverEnabled, setEnabled: setDataSaverEnabled } =
    useDataSaver();
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installHelp, setInstallHelp] = useState("");

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setInstallHelp("Jambo Agri has been installed.");
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) {
      setInstallHelp(
        "Use your browser menu and choose Install app or Add to Home Screen."
      );
      return;
    }

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      setInstallHelp(
        choice.outcome === "accepted"
          ? "Jambo Agri is being installed."
          : "Installation was cancelled."
      );
    } catch (error) {
      console.error("Could not start app installation.", error);
      setInstallHelp("Installation could not be started in this browser.");
    }
  }

  const dataSaverButton = () => (
    <button
      type="button"
      aria-pressed={dataSaverEnabled}
      onClick={() => setDataSaverEnabled(!dataSaverEnabled)}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Gauge aria-hidden="true" className="h-4 w-4" />
      <span>{dataSaverEnabled ? "Data saver on" : "Data saver off"}</span>
    </button>
  );

  const installButton = () => (
    <button
      type="button"
      onClick={() => void handleInstall()}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary/20 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Download aria-hidden="true" className="h-4 w-4" />
      Install app
    </button>
  );

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Crops", href: "/crops" },
    { name: "Farmer Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav aria-label="Primary navigation" className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <Leaf className="h-6 w-6" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-primary">
              Jambo Agri
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center space-x-4 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={location === link.href ? "page" : undefined}
                className={cn(
                  "block rounded-sm text-sm font-medium transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                  location === link.href
                    ? "font-bold text-primary underline decoration-secondary decoration-2 underline-offset-8"
                    : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
            {dataSaverButton()}
            {installButton()}
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring xl:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={cn(
          "border-t border-border/60 bg-white xl:hidden",
          isOpen ? "block" : "hidden"
        )}
      >
        <div className="container mx-auto flex flex-col space-y-2 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={location === link.href ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                location === link.href
                  ? "bg-accent text-primary"
                  : "text-foreground hover:bg-muted"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex min-h-10 w-full items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => setIsOpen(false)}
          >
            Get a Quote
          </Link>
          {dataSaverButton()}
          {installButton()}
        </div>
      </div>
      {installHelp && (
        <p
          role="status"
          aria-live="polite"
          className="container mx-auto px-4 pb-2 text-sm text-muted-foreground md:px-6"
        >
          {installHelp}
        </p>
      )}
    </nav>
  );
}

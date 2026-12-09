import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Crops from "@/pages/Crops";
import Contact from "@/pages/Contact";
import Resources from "@/pages/Resources";
import Privacy from "@/pages/Privacy";
import EmailUpdateAction from "@/pages/EmailUpdateAction";
import { DataSaverProvider } from "@/contexts/DataSaverContext";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(
    () => typeof navigator === "undefined" || navigator.onLine
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 top-16 z-[60] border-b border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 shadow-sm md:top-20"
    >
      <div className="container mx-auto flex items-start gap-2">
        <WifiOff aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          You’re offline. Cached pages may still be available, but enquiries
          can only be sent after your connection returns.
        </p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/crops" component={Crops} />
      <Route path="/contact" component={Contact} />
      <Route path="/resources" component={Resources} />
      <Route path="/privacy" component={Privacy} />
      <Route
        path="/updates/confirm"
        component={() => <EmailUpdateAction action="confirm" />}
      />
      <Route
        path="/updates/unsubscribe"
        component={() => <EmailUpdateAction action="unsubscribe" />}
      />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <DataSaverProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-white focus:shadow-lg"
          >
            Skip to content
          </a>
          <ScrollToTop />
          <Toaster />
          <ConnectionStatus />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </DataSaverProvider>
  );
}

export default App;

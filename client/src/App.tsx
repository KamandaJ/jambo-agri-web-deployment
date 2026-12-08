import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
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
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </DataSaverProvider>
  );
}

export default App;

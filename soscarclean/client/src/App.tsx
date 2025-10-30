import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Pricing from "@/pages/Pricing";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Legal from "@/pages/Legal";
import CGV from "@/pages/CGV";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

// Components
import FloatingNavBadge from "@/components/FloatingNavBadge";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/prestations" component={Services} />
      <Route path="/tarifs" component={Pricing} />
      <Route path="/contact" component={Contact} />
      <Route path="/a-propos" component={About} />
      <Route path="/mentions-legales" component={Legal} />
      <Route path="/cgv" component={CGV} />
      <Route path="/admin" component={Admin} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background font-sans antialiased">
          <Router />
          <Toaster />
          <FloatingNavBadge />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
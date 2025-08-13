
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Clients from "./pages/Clients";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import AdvancedCncMachining from "./pages/articles/AdvancedCncMachining";
import MicronLevelPrecision from "./pages/articles/MicronLevelPrecision";
import SustainableManufacturing from "./pages/articles/SustainableManufacturing";
import RapidPrototyping from "./pages/articles/RapidPrototyping";
import QualityControlExcellence from "./pages/articles/QualityControlExcellence";
import ManufacturingAutomation from "./pages/articles/ManufacturingAutomation";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/articles/advanced-cnc-machining" element={<AdvancedCncMachining />} />
          <Route path="/articles/micron-level-precision" element={<MicronLevelPrecision />} />
          <Route path="/articles/sustainable-manufacturing" element={<SustainableManufacturing />} />
          <Route path="/articles/rapid-prototyping" element={<RapidPrototyping />} />
          <Route path="/articles/quality-control-excellence" element={<QualityControlExcellence />} />
          <Route path="/articles/manufacturing-automation" element={<ManufacturingAutomation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

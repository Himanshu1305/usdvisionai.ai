import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Solutions from './pages/Solutions';
import AISoftwareDevelopment from './pages/AISoftwareDevelopment';
import AIAutomation from './pages/AIAutomation';
import DataAnalytics from './pages/DataAnalytics';
import AIContentStudio from './pages/AIContentStudio';
import AIConsulting from './pages/AIConsulting';
import IndustryBanking from './pages/IndustryBanking';
import IndustryRetail from './pages/IndustryRetail';
import IndustryHealthcare from './pages/IndustryHealthcare';
import IndustryManufacturing from './pages/IndustryManufacturing';
import CaseStudies from './pages/CaseStudies';
import Demo from './pages/Demo';
import About from './pages/About';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Security from './pages/Security';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/software-development" element={<AISoftwareDevelopment />} />
          <Route path="/solutions/automation" element={<AIAutomation />} />
          <Route path="/solutions/analytics" element={<DataAnalytics />} />
          <Route path="/solutions/content-studio" element={<AIContentStudio />} />
          <Route path="/solutions/consulting" element={<AIConsulting />} />
          <Route path="/industries/banking" element={<IndustryBanking />} />
          <Route path="/industries/retail" element={<IndustryRetail />} />
          <Route path="/industries/healthcare" element={<IndustryHealthcare />} />
          <Route path="/industries/manufacturing" element={<IndustryManufacturing />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/security" element={<Security />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
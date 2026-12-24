import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollToTop from './components/ScrollToTop';
import { HeroProvider } from './context/HeroContext';
import Index from './pages/Index';
import About from './pages/About';
import Services from './pages/Services';
import AIAutomation from './pages/AIAutomation';
import AIConsulting from './pages/AIConsulting';
import AIReadinessReview from './pages/AIReadinessReview';
import AIContentStudio from './pages/AIContentStudio';
import AISoftwareDevelopment from './pages/AISoftwareDevelopment';
import DataAnalytics from './pages/DataAnalytics';
import CaseStudies from './pages/CaseStudies';
import Process from './pages/Process';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Careers from './pages/Careers';
import Demo from './pages/Demo';
import Security from './pages/Security';
import IndustryBanking from './pages/IndustryBanking';
import IndustryHealthcare from './pages/IndustryHealthcare';
import IndustryManufacturing from './pages/IndustryManufacturing';
import IndustryRetail from './pages/IndustryRetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <HeroProvider>
        <Toaster />
        <BrowserRouter>
          <ScrollToTop />
          <AnimatedBackground />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/ai-automation" element={<AIAutomation />} />
          <Route path="/services/ai-consulting" element={<AIConsulting />} />
          <Route path="/services/ai-readiness-review" element={<AIReadinessReview />} />
          <Route path="/services/ai-content-studio" element={<AIContentStudio />} />
          <Route path="/services/ai-software-development" element={<AISoftwareDevelopment />} />
          <Route path="/services/data-analytics" element={<DataAnalytics />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/security" element={<Security />} />
          <Route path="/industries/banking" element={<IndustryBanking />} />
          <Route path="/industries/healthcare" element={<IndustryHealthcare />} />
          <Route path="/industries/manufacturing" element={<IndustryManufacturing />} />
          <Route path="/industries/retail" element={<IndustryRetail />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </HeroProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
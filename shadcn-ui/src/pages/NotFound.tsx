import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <SEO
        title="Page Not Found | USD Vision AI"
        description="The page you're looking for doesn't exist. Return to USD Vision AI's homepage to explore our AI automation services."
        noIndex
      />
      <Navigation />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-32 text-center">
        <FadeInSection>
          <div className="space-y-6 max-w-lg">
            <div className="space-y-4">
              <div className="text-9xl font-bold font-serif text-[#c9a961] leading-none">404</div>
              <h1 className="text-3xl font-bold font-serif text-white">Page Not Found</h1>
              <p className="text-lg text-gray-200">
                The page you're looking for doesn't exist or may have been moved.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Link to="/">
                <Button size="lg" className="btn-premium w-full sm:w-auto">
                  Return Home
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961] w-full sm:w-auto"
                onClick={() => window.history.back()}
              >
                Go Back
              </Button>
            </div>
          </div>
        </FadeInSection>
      </main>

      <Footer />
    </div>
  );
}

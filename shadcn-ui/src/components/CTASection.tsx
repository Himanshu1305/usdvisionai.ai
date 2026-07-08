import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { BOOKING_URL } from '@/config/site';

interface CTASectionProps {
  title: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export default function CTASection({
  title,
  description,
  primaryButtonText = 'Request a Demo',
  primaryButtonLink = '/contact',
  secondaryButtonText = 'Learn More',
  secondaryButtonLink = '/services',
}: CTASectionProps) {
  return (
    <div className="py-20 px-6 bg-gradient-to-r from-[#c9a961]/10 via-purple-500/10 to-[#c9a961]/10 border-y border-[#c9a961]/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#c9a961]">{title}</h2>
          <p className="text-lg text-gray-100">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {BOOKING_URL ? (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                  {primaryButtonText}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            ) : (
              <Link to={primaryButtonLink}>
                <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                  {primaryButtonText}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            )}
            <Link to={secondaryButtonLink}>
              <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 text-lg px-8 py-6 rounded-full">
                {secondaryButtonText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

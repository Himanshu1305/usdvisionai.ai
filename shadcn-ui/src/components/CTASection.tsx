import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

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
  secondaryButtonLink = '/solutions',
}: CTASectionProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center text-white space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
          <p className="text-lg text-blue-100">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to={primaryButtonLink}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                {primaryButtonText}
              </Button>
            </Link>
            <Link to={secondaryButtonLink}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                {secondaryButtonText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
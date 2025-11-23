import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CaseStudyCard from '@/components/CaseStudyCard';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function CaseStudies() {
  const caseStudies = [
    {
      company: 'Global Bank Corp',
      industry: 'Banking',
      challenge: 'Manual fraud detection resulted in $2M annual losses, high false positive rates, and poor customer experience with delayed transactions.',
      solution: 'Implemented AI-powered real-time fraud detection system with machine learning models analyzing transaction patterns, user behavior, and risk indicators across 1M+ daily transactions.',
      metrics: [
        { value: '94%', label: 'Fraud Detection' },
        { value: '60%', label: 'Cost Reduction' },
        { value: '2.5x', label: 'Faster Processing' },
      ],
      image: '/assets/case-study-success_variant_1.jpg',
      testimonial: 'USD VISION AI transformed our fraud detection capabilities. The system pays for itself many times over.',
      author: 'John Smith, CTO',
    },
    {
      company: 'RetailMax',
      industry: 'Retail',
      challenge: 'Inefficient inventory management leading to frequent stockouts, overstock situations, and $5M in lost revenue annually.',
      solution: 'Deployed AI-powered demand forecasting and automated inventory optimization system analyzing sales history, seasonality, trends, and external factors across 200+ locations.',
      metrics: [
        { value: '35%', label: 'Inventory Reduction' },
        { value: '89%', label: 'Forecast Accuracy' },
        { value: '$4.2M', label: 'Annual Savings' },
      ],
      image: '/assets/case-study-success_variant_2.jpg',
      testimonial: 'The ROI exceeded our expectations. We now have the right products in the right places at the right time.',
      author: 'Sarah Johnson, VP Operations',
    },
    {
      company: 'Regional Hospital Network',
      industry: 'Healthcare',
      challenge: 'Fragmented patient data across 15+ systems preventing holistic view of care, causing delays in treatment decisions and inefficient resource allocation.',
      solution: 'Built comprehensive AI analytics platform integrating all data sources with real-time dashboards, predictive models for patient outcomes, and automated reporting.',
      metrics: [
        { value: '25%', label: 'Better Outcomes' },
        { value: '$3.5M', label: 'Cost Savings' },
        { value: '90%', label: 'Faster Reporting' },
      ],
      image: '/assets/case-study-success_variant_3.jpg',
      testimonial: 'This platform has fundamentally changed how we deliver patient care and manage our operations.',
      author: 'Dr. Michael Chen, Chief Medical Officer',
    },
    {
      company: 'Manufacturing Corp',
      industry: 'Manufacturing',
      challenge: 'Frequent unplanned equipment downtime causing production delays, high maintenance costs, and $8M annual revenue loss.',
      solution: 'Implemented IoT sensors with ML-powered predictive maintenance system monitoring 500+ machines across 12 facilities, predicting failures 2-4 weeks in advance.',
      metrics: [
        { value: '40%', label: 'Downtime Reduction' },
        { value: '30%', label: 'Maintenance Savings' },
        { value: '$5.8M', label: 'Annual Savings' },
      ],
      image: '/assets/case-study-success_variant_4.jpg',
      testimonial: 'Predictive maintenance has been a game-changer. We prevent problems before they impact production.',
      author: 'Robert Williams, Plant Manager',
    },
    {
      company: 'TechBrand',
      industry: 'Technology',
      challenge: 'Limited in-house resources for consistent content production, struggling to maintain social media presence and brand awareness.',
      solution: 'Launched AI-powered content studio generating 1,200+ pieces of social media content over 90 days with automated scheduling and performance optimization.',
      metrics: [
        { value: '300%', label: 'Engagement Increase' },
        { value: '85%', label: 'Cost Reduction' },
        { value: '10x', label: 'Content Output' },
      ],
      image: '/assets/case-study-success_variant_5.jpg',
      testimonial: 'We went from struggling to keep up to leading our industry in social media presence.',
      author: 'Emily Davis, Marketing Director',
    },
    {
      company: 'Enterprise Solutions Inc',
      industry: 'Technology',
      challenge: 'Fragmented AI initiatives across departments with no clear strategy, governance, or measurable ROI.',
      solution: 'Developed comprehensive AI strategy with governance framework, prioritized use cases, pilot programs, and implementation roadmap for enterprise-wide transformation.',
      metrics: [
        { value: '$15M', label: 'Annual Savings' },
        { value: '12', label: 'AI Projects' },
        { value: '85%', label: 'Employee Adoption' },
      ],
      image: '/assets/case-study-success_variant_6.jpg',
      testimonial: 'The strategic guidance was invaluable. We now have a clear path forward with measurable results.',
      author: 'David Brown, Chief Innovation Officer',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Success Stories from{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Real Clients
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how organizations across industries are transforming their operations 
            and achieving measurable results with our AI solutions.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                <CaseStudyCard {...study} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Case Studies */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Case Studies</h2>
          <div className="space-y-12 max-w-5xl mx-auto">
            {caseStudies.slice(0, 3).map((study, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid md:grid-cols-3">
                  <div className="md:col-span-2 p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-2xl font-bold">{study.company}</h3>
                      <Badge>{study.industry}</Badge>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-gray-500 mb-2">The Challenge</h4>
                        <p className="text-gray-700">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-gray-500 mb-2">Our Solution</h4>
                        <p className="text-gray-700">{study.solution}</p>
                      </div>
                      <div className="pt-4 border-t">
                        <p className="text-gray-600 italic">"{study.testimonial}"</p>
                        <p className="text-sm text-gray-500 mt-2">— {study.author}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white flex flex-col justify-center">
                    <h4 className="text-lg font-semibold mb-6">Impact</h4>
                    <div className="space-y-4">
                      {study.metrics.map((metric, idx) => (
                        <div key={idx}>
                          <div className="text-3xl font-bold">{metric.value}</div>
                          <div className="text-sm text-blue-100">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of organizations achieving transformative results with AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="inline-block">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg">
                Schedule Consultation
              </button>
            </a>
            <a href="/solutions" className="inline-block">
              <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold text-lg">
                Explore Solutions
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
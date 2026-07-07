import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Activity, Users, FileText } from 'lucide-react';

export default function IndustryHealthcare() {
  const challenges = [
    'Patient data fragmentation',
    'Diagnostic accuracy and speed',
    'Resource allocation optimization',
    'Regulatory compliance (HIPAA)',
    'Patient care coordination',
    'Administrative burden',
  ];

  const solutions = [
    {
      icon: Activity,
      title: 'AI Diagnostics',
      description: 'Advanced image analysis and pattern recognition for faster, more accurate diagnoses in radiology, pathology, and more.',
      impact: '25% improved accuracy',
    },
    {
      icon: Heart,
      title: 'Patient Care Optimization',
      description: 'Predictive analytics for patient outcomes, readmission risk, and personalized treatment recommendations.',
      impact: '30% better outcomes',
    },
    {
      icon: Users,
      title: 'Resource Management',
      description: 'Optimize staff scheduling, bed allocation, and equipment utilization with AI-powered forecasting.',
      impact: '40% efficiency gain',
    },
    {
      icon: FileText,
      title: 'Clinical Documentation',
      description: 'Automated medical transcription and documentation that reduces administrative time by 60%.',
      impact: '60% time savings',
    },
  ];

  const useCases = [
    {
      title: 'Medical Imaging Analysis',
      description: 'AI-powered analysis of X-rays, MRIs, and CT scans to detect abnormalities and assist radiologists.',
      results: ['95% detection accuracy', '50% faster diagnosis', 'Reduced false negatives'],
    },
    {
      title: 'Predictive Patient Monitoring',
      description: 'Real-time monitoring of patient vitals with early warning systems for deterioration or complications.',
      results: ['Early intervention', '25% fewer complications', 'Improved patient safety'],
    },
    {
      title: 'Drug Discovery',
      description: 'Accelerate drug development with AI-powered molecular analysis and clinical trial optimization.',
      results: ['3x faster discovery', '40% cost reduction', 'Higher success rates'],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="AI Solutions for Healthcare | USD Vision AI"
        description="AI-powered diagnostics, patient scheduling, and care coordination for hospitals and clinics. USD Vision AI helps healthcare providers deliver better outcomes with less admin overhead."
        keywords="AI healthcare solutions, hospital AI, patient scheduling automation, healthcare AI India, clinical AI tools"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-teal-50 to-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Healthcare
                </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                AI for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Better Healthcare
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Enhance patient care, improve diagnostic accuracy, and optimize operations with 
                AI solutions designed for healthcare providers and medical institutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                    Learn More
                  </Button>
                </Link>
                <Link to="/case-studies">
                  <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/industry-healthcare_variant_1.jpg"
                alt="Healthcare AI Solutions"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Healthcare Challenges</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {challenges.map((challenge, index) => (
              <div key={index} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-sm">!</span>
                </div>
                <span className="text-gray-700">{challenge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI Healthcare Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced AI technologies improving patient outcomes and operational efficiency
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center mb-4">
                    <solution.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{solution.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold text-blue-600">{solution.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Healthcare Use Cases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming patient care with AI-powered solutions
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{useCase.description}</p>
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold mb-3">Key Results:</div>
                    <ul className="space-y-2">
                      {useCase.results.map((result, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="text-blue-600 mr-2">✓</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Success Story</h2>
          </div>
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 bg-white">
                <div className="text-sm font-semibold text-blue-600 mb-2">CASE STUDY</div>
                <h3 className="text-2xl font-bold mb-4">Regional Hospital Network</h3>
                <p className="text-gray-600 mb-6">
                  Implemented comprehensive AI analytics platform integrating data from 15+ systems 
                  to provide real-time insights into patient care, operations, and finances.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Challenge</div>
                    <p className="text-sm">Fragmented data preventing holistic view of patient care and operations</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Solution</div>
                    <p className="text-sm">Unified AI platform with predictive analytics and real-time dashboards</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-teal-600 p-8 text-white flex flex-col justify-center">
                <h4 className="text-lg font-semibold mb-6">Results</h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">25%</div>
                    <div className="text-sm text-blue-100">Improved Patient Outcomes</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">$3.5M</div>
                    <div className="text-sm text-blue-100">Annual Cost Savings</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">90%</div>
                    <div className="text-sm text-blue-100">Faster Reporting</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Healthcare Impact</h2>
            <p className="text-lg text-gray-600">Average results across our healthcare clients</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { metric: '25%', label: 'Better Patient Outcomes' },
              { metric: '60%', label: 'Admin Time Reduction' },
              { metric: '95%', label: 'Diagnostic Accuracy' },
              { metric: '40%', label: 'Efficiency Improvement' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{item.metric}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Transform Healthcare with AI"
        description="Let's discuss how our AI solutions can improve patient care and operational efficiency in your organization."
        primaryButtonText="Contact Us"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}
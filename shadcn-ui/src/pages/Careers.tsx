import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase, Clock } from 'lucide-react';

export default function Careers() {
  const benefits = [
    { title: 'Competitive Salary', description: 'Industry-leading compensation packages with performance bonuses' },
    { title: 'Health & Wellness', description: 'Comprehensive health insurance, dental, vision, and mental health support' },
    { title: 'Flexible Work', description: 'Remote-first culture with flexible hours and work-life balance' },
    { title: 'Learning Budget', description: '$5,000 annual budget for courses, conferences, and certifications' },
    { title: 'Equity Options', description: 'Stock options to share in the company\'s success' },
    { title: 'Paid Time Off', description: 'Generous PTO policy including vacation, sick days, and parental leave' },
  ];

  const openings = [
    {
      title: 'Senior AI Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build and deploy production AI systems using LLMs, ML models, and cloud infrastructure.',
    },
    {
      title: 'Data Scientist',
      department: 'Data Science',
      location: 'Hyderabad, India',
      type: 'Full-time',
      description: 'Develop predictive models and analytics solutions for enterprise clients.',
    },
    {
      title: 'ML Ops Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Design and maintain ML infrastructure, CI/CD pipelines, and monitoring systems.',
    },
    {
      title: 'AI Product Manager',
      department: 'Product',
      location: 'Hyderabad, India',
      type: 'Full-time',
      description: 'Define product strategy and roadmap for AI-powered solutions.',
    },
    {
      title: 'Solutions Architect',
      department: 'Sales',
      location: 'Remote',
      type: 'Full-time',
      description: 'Design technical solutions and support pre-sales activities for enterprise clients.',
    },
    {
      title: 'AI Research Scientist',
      department: 'Research',
      location: 'Hyderabad, India',
      type: 'Full-time',
      description: 'Conduct cutting-edge research in machine learning and push boundaries of applied AI.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Careers at USD Vision AI | Join Our Team"
        description="Join the USD Vision AI team in Hyderabad and help build the AI systems that transform how businesses work. We're hiring engineers, strategists, and AI specialists."
        keywords="USD Vision AI careers, AI jobs Hyderabad, AI engineer jobs India, machine learning jobs Hyderabad"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Join Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Team
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Build the future of AI with a team of passionate innovators solving real-world problems
          </p>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-center">Why USD VISION AI?</h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            We're building a company where talented people can do their best work, learn continuously, 
            and make a real impact on how businesses use AI.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Innovation', description: 'Work on cutting-edge AI projects with the latest technologies' },
              { title: 'Impact', description: 'See your work deployed at scale, helping businesses transform' },
              { title: 'Growth', description: 'Continuous learning opportunities and clear career progression' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl mb-4">
                    {index === 0 ? '🚀' : index === 1 ? '💡' : '📈'}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Benefits & Perks</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Open Positions</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {openings.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <Badge>{job.department}</Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </div>
                      </div>
                    </div>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Don't See the Right Role?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We're always looking for talented people. Send us your resume and let's talk about how you can contribute.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
            Send Your Resume
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
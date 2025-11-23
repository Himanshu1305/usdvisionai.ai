import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Zap, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We stay at the forefront of AI technology, continuously exploring and implementing cutting-edge solutions.',
    },
    {
      icon: Users,
      title: 'Client Success',
      description: 'Your success is our success. We\'re committed to delivering measurable results and long-term value.',
    },
    {
      icon: Zap,
      title: 'Excellence',
      description: 'We maintain the highest standards in everything we do, from code quality to customer service.',
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'We prioritize data security, ethical AI practices, and transparent communication in all our engagements.',
    },
  ];

  const techStack = [
    'Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain',
    'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
    'React', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB',
  ];

  const team = [
    { role: 'AI Engineers', count: '50+' },
    { role: 'Data Scientists', count: '30+' },
    { role: 'Cloud Architects', count: '20+' },
    { role: 'Product Managers', count: '15+' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              USD VISION AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're an AI-first technology company on a mission to make advanced AI accessible 
            and practical for businesses of all sizes.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower organizations with AI technologies that drive innovation, optimize operations, 
                and create sustainable competitive advantages. We believe AI should be accessible, ethical, 
                and deliver measurable business value.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Founded in 2020, USD VISION AI emerged from a simple observation: while AI technology 
                was advancing rapidly, most businesses struggled to implement it effectively. We set out 
                to bridge this gap by combining deep technical expertise with practical business understanding.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we've helped over 500 organizations across industries transform their operations 
                with AI. Our team of 100+ AI specialists works with clients ranging from startups to 
                Fortune 500 companies, delivering solutions that drive real business impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            {team.map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{item.count}</div>
                  <div className="text-sm text-gray-600">{item.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto">
            Our diverse team brings together expertise in machine learning, software engineering, 
            data science, and business strategy. We're united by a passion for solving complex 
            problems with innovative AI solutions.
          </p>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Technology Stack</h2>
          <p className="text-center text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            We leverage industry-leading technologies to build robust, scalable AI solutions
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="font-medium text-gray-700">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">By the Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { stat: '500+', label: 'Projects Delivered' },
              { stat: '100+', label: 'Team Members' },
              { stat: '98%', label: 'Client Satisfaction' },
              { stat: '15+', label: 'Industries Served' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {item.stat}
                </div>
                <div className="text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Join Us on the AI Journey</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're looking to transform your business or join our team, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg">
                Work With Us
              </button>
            </a>
            <a href="/careers">
              <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold text-lg">
                Join Our Team
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
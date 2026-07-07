import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, FileCheck, Users, Eye, CheckCircle } from 'lucide-react';

export default function Security() {
  const principles = [
    {
      icon: Shield,
      title: 'Data Security',
      description: 'Enterprise-grade encryption, secure data handling, and practices aligned with SOC 2, GDPR, and HIPAA security frameworks.',
    },
    {
      icon: Lock,
      title: 'Access Control',
      description: 'Role-based access control, multi-factor authentication, and comprehensive audit logging for all system access.',
    },
    {
      icon: FileCheck,
      title: 'Compliance',
      description: 'Regular security audits, penetration testing, and adherence to international data protection regulations.',
    },
    {
      icon: Users,
      title: 'Ethical AI',
      description: 'Transparent AI development, bias detection and mitigation, and responsible use of artificial intelligence.',
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Clear documentation of AI capabilities, limitations, and decision-making processes for all stakeholders.',
    },
    {
      icon: CheckCircle,
      title: 'Governance',
      description: 'Established AI governance framework with clear policies, procedures, and accountability measures.',
    },
  ];

  const securityPractices = [
    'AES-256 encryption at rest, TLS 1.3 in transit',
    'Role-based access control (RBAC) with MFA',
    'Automated daily backups with 30-day retention',
    'Network segmentation and dedicated customer environments',
    '24/7 security monitoring and intrusion detection',
    'Tamper-proof audit logging of all data operations',
  ];

  const policies = [
    {
      title: 'Data Privacy Policy',
      description: 'How we collect, use, store, and protect your data with strict privacy controls.',
    },
    {
      title: 'AI Ethics Guidelines',
      description: 'Our commitment to developing and deploying AI responsibly and ethically.',
    },
    {
      title: 'Security Practices',
      description: 'Comprehensive security measures protecting your data and systems.',
    },
    {
      title: 'Incident Response',
      description: 'Procedures for detecting, responding to, and recovering from security incidents.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Security & Compliance | USD Vision AI"
        description="USD Vision AI takes data security seriously — encryption, access controls, and compliance best practices built into every AI solution we deliver for your business."
        keywords="AI security compliance, data security AI, AI GDPR compliance, secure AI deployment, enterprise AI security"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Security &{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Responsible AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trust is our priority. We maintain the highest standards of security, 
            privacy, and ethical AI practices.
          </p>
        </div>
      </section>

      {/* Security Principles */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Security Principles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <principle.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Practices */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Security Practices</h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our practices are aligned with SOC 2, ISO 27001, GDPR, and HIPAA security frameworks
          </p>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {securityPractices.map((practice) => (
              <div
                key={practice}
                className="px-8 py-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border-2 border-blue-100"
              >
                <span className="font-semibold text-gray-700">{practice}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Protection */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Data Protection Measures</h2>
          <div className="space-y-6">
            {[
              {
                title: 'Encryption',
                description: 'All data encrypted at rest (AES-256) and in transit (TLS 1.3) with regular key rotation.',
              },
              {
                title: 'Access Controls',
                description: 'Strict role-based access control with multi-factor authentication and least-privilege principles.',
              },
              {
                title: 'Data Isolation',
                description: 'Customer data isolated in dedicated environments with network segmentation and firewalls.',
              },
              {
                title: 'Backup & Recovery',
                description: 'Automated daily backups with 30-day retention and tested disaster recovery procedures.',
              },
              {
                title: 'Monitoring',
                description: '24/7 security monitoring, intrusion detection, and automated threat response systems.',
              },
              {
                title: 'Audit Logging',
                description: 'Comprehensive logging of all system access and data operations with tamper-proof storage.',
              },
            ].map((measure, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{measure.title}</h3>
                      <p className="text-gray-600">{measure.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Ethics */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Responsible AI Commitment</h2>
          <Card>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Fairness & Bias Mitigation</h3>
                  <p className="text-gray-600">
                    We actively test for and mitigate bias in our AI models, ensuring fair and equitable 
                    outcomes across all demographic groups.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Transparency & Explainability</h3>
                  <p className="text-gray-600">
                    Our AI systems provide clear explanations for their decisions, enabling stakeholders 
                    to understand and trust the technology.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Human Oversight</h3>
                  <p className="text-gray-600">
                    Critical decisions always include human review and approval, with clear escalation 
                    paths and accountability measures.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Privacy by Design</h3>
                  <p className="text-gray-600">
                    Privacy considerations are built into every stage of AI development, from data 
                    collection to model deployment.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Policies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {policies.map((policy, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{policy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{policy.description}</p>
                  <button className="text-blue-600 font-semibold hover:underline">
                    Read Full Policy →
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">Security Questions?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our security team is available to answer your questions and provide additional documentation.
          </p>
          <a href="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700">
              Contact Security Team
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
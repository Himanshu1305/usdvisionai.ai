import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Lock, FileCheck, Users, Eye, CheckCircle, ArrowRight } from 'lucide-react';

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

  const dataProtection = [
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
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Security & Compliance | USD Vision AI"
        description="USD Vision AI takes data security seriously — encryption, access controls, and compliance best practices built into every AI solution we deliver for your business."
        keywords="AI security compliance, data security AI, AI GDPR compliance, secure AI deployment, enterprise AI security"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeInSection>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
              Security &{' '}
              <span className="gradient-text">Responsible AI</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Your trust is our priority. We maintain the highest standards of security,
              privacy, and ethical AI practices in everything we build.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Security Principles */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Our Security Principles</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {principles.map((principle, index) => (
                <FadeInSection key={index} delay={index * 80}>
                  <Card className="luxury-card hover:scale-105 transition-transform duration-300">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-[#c9a961]/30">
                        <principle.icon className="w-6 h-6 text-black" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-[#c9a961] font-serif">{principle.title}</h3>
                      <p className="text-gray-100 leading-relaxed">{principle.description}</p>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Security Practices */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <h2 className="text-4xl font-bold mb-4 text-center font-serif text-[#c9a961]">Our Security Practices</h2>
            <p className="text-center text-gray-100 mb-12 max-w-3xl mx-auto">
              Aligned with SOC 2, ISO 27001, GDPR, and HIPAA security frameworks
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {securityPractices.map((practice) => (
                <div
                  key={practice}
                  className="px-6 py-3 bg-[#c9a961]/5 border border-[#c9a961]/25 rounded-xl hover:border-[#c9a961]/50 transition-colors"
                >
                  <span className="font-semibold text-gray-100">{practice}</span>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Data Protection */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-12 text-center font-serif text-[#c9a961]">Data Protection Measures</h2>
            <div className="space-y-4">
              {dataProtection.map((measure, index) => (
                <FadeInSection key={index} delay={index * 60}>
                  <Card className="luxury-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-[#c9a961]/20 border border-[#c9a961]/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <CheckCircle className="w-5 h-5 text-[#c9a961]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-1 text-[#c9a961]">{measure.title}</h3>
                          <p className="text-gray-100">{measure.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* AI Ethics */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <FadeInSection>
            <h2 className="text-4xl font-bold mb-10 text-center font-serif text-[#c9a961]">Responsible AI Commitment</h2>
            <Card className="luxury-card">
              <CardContent className="p-10">
                <div className="space-y-7">
                  {[
                    {
                      title: 'Fairness & Bias Mitigation',
                      desc: 'We actively test for and mitigate bias in our AI models, ensuring fair and equitable outcomes across all demographic groups.',
                    },
                    {
                      title: 'Transparency & Explainability',
                      desc: 'Our AI systems provide clear explanations for their decisions, enabling stakeholders to understand and trust the technology.',
                    },
                    {
                      title: 'Human Oversight',
                      desc: 'Critical decisions always include human review and approval, with clear escalation paths and accountability measures.',
                    },
                    {
                      title: 'Privacy by Design',
                      desc: 'Privacy considerations are built into every stage of AI development, from data collection to model deployment.',
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <h3 className="font-semibold text-lg mb-2 text-[#c9a961] font-serif">{item.title}</h3>
                      <p className="text-gray-100">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* Policies */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-12 text-center font-serif text-[#c9a961]">Our Policies</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {policies.map((policy, index) => (
                <FadeInSection key={index} delay={index * 80}>
                  <Card className="luxury-card hover:scale-105 transition-transform duration-300">
                    <CardContent className="p-7">
                      <h3 className="font-semibold text-lg mb-2 text-[#c9a961] font-serif">{policy.title}</h3>
                      <p className="text-gray-100 mb-4">{policy.description}</p>
                      <Link to="/contact" className="text-[#c9a961] font-semibold hover:underline text-sm">
                        Request documentation →
                      </Link>
                    </CardContent>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Contact */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <FadeInSection>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">Security Questions?</h2>
                <p className="text-lg text-gray-100 mb-8">
                  Our team is available to answer your questions and provide additional security documentation.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                    Contact Us
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}

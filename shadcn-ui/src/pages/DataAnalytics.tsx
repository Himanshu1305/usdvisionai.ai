import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import FadeInSection from '@/components/FadeInSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BarChart3, TrendingUp, Database, Gauge, Brain, LineChart } from 'lucide-react';

export default function DataAnalytics() {
  const capabilities = [
    {
      icon: BarChart3,
      title: 'Real-time Dashboards',
      description: 'Interactive visualizations that update in real-time, providing instant insights into your business metrics.',
    },
    {
      icon: TrendingUp,
      title: 'Predictive Analytics',
      description: 'ML-powered forecasting to predict trends, customer behavior, and business outcomes with high accuracy.',
    },
    {
      icon: Database,
      title: 'Data Pipelines',
      description: 'Robust ETL processes that collect, transform, and load data from multiple sources seamlessly.',
    },
    {
      icon: Gauge,
      title: 'Performance Monitoring',
      description: 'Track KPIs, set alerts, and monitor business performance across all departments and systems.',
    },
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Automated anomaly detection and intelligent recommendations based on data patterns.',
    },
    {
      icon: LineChart,
      title: 'Custom Reports',
      description: 'Tailored reporting solutions that deliver the exact insights your stakeholders need.',
    },
  ];

  const features = [
    'Multi-source data integration',
    'Real-time data processing',
    'Advanced visualization',
    'Predictive modeling',
    'Automated reporting',
    'Mobile dashboards',
    'Role-based access',
    'Export capabilities',
  ];

  const useCases = [
    {
      title: 'Sales Performance Analytics',
      description: 'Track sales metrics, identify trends, and forecast revenue with ML-powered predictions.',
      metrics: ['Revenue tracking', 'Pipeline analysis', 'Win rate optimization', 'Territory performance'],
    },
    {
      title: 'Customer Behavior Analysis',
      description: 'Understand customer journeys, predict churn, and identify upsell opportunities.',
      metrics: ['Churn prediction', 'Lifetime value', 'Segmentation', 'Engagement tracking'],
    },
    {
      title: 'Operational Intelligence',
      description: 'Monitor operations in real-time, identify bottlenecks, and optimize resource allocation.',
      metrics: ['Process efficiency', 'Resource utilization', 'Cost analysis', 'Quality metrics'],
    },
  ];

  const faqs = [
    {
      question: 'What data sources can you integrate?',
      answer: 'We integrate with virtually any data source including databases (SQL, NoSQL), cloud platforms (AWS, Azure, GCP), SaaS applications (Salesforce, HubSpot, etc.), APIs, files (CSV, Excel, JSON), and IoT devices. Our data pipelines handle structured and unstructured data.',
    },
    {
      question: 'How quickly can we see results?',
      answer: 'Initial dashboards can be deployed in 2-3 weeks. Comprehensive analytics platforms with predictive models typically take 2-3 months. We deliver incremental value throughout the project with regular demos and iterations.',
    },
    {
      question: 'Do you provide training for our team?',
      answer: 'Yes, we provide comprehensive training including dashboard usage, report creation, data interpretation, and best practices. We offer both live training sessions and recorded materials for ongoing reference.',
    },
    {
      question: 'How do you ensure data accuracy?',
      answer: 'We implement data validation rules, automated quality checks, and reconciliation processes. Our pipelines include error handling, logging, and monitoring to ensure data integrity throughout the entire flow.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Data Analytics Services | USD Vision AI"
        description="Real-time dashboards, predictive analytics, and AI-powered business intelligence from USD Vision AI. Turn raw data into decisions that drive revenue and cut costs."
        keywords="data analytics services, business intelligence, predictive analytics, AI dashboards, data visualisation India"
      />
      <StructuredData type="Service" data={{
        name: 'Data Analytics & Business Intelligence',
        url: 'https://usdvisionai.com/services/data-analytics',
        description: 'Real-time dashboards, predictive analytics, and AI-powered business intelligence that turns raw data into actionable decisions.',
        provider: { '@type': 'Organization', name: 'USD Vision AI LLP', url: 'https://usdvisionai.com' },
        areaServed: 'Worldwide',
        serviceType: 'Data Analytics',
      }} />
      <StructuredData type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://usdvisionai.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://usdvisionai.com/services' },
          { '@type': 'ListItem', position: 3, name: 'Data Analytics', item: 'https://usdvisionai.com/services/data-analytics' },
        ],
      }} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-[#c9a961]/10 text-[#c9a961] border border-[#c9a961]/30 rounded-full text-sm font-medium">
                    Data Analytics & Business Intelligence
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight font-serif">
                  Transform Data into{' '}
                  <span className="gradient-text">Actionable Insights</span>
                </h1>
                <p className="text-xl text-gray-200">
                  Turn raw data into decisions with AI-powered analytics, real-time dashboards,
                  and predictive models that surface what actually matters.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="btn-premium">
                      Get Started
                    </Button>
                  </Link>
                  <Link to="/demo">
                    <Button size="lg" variant="outline" className="border-[#c9a961]/50 text-[#c9a961] hover:bg-[#c9a961]/10 hover:text-[#c9a961]">
                      View Demo Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={150}>
              <div className="relative">
                <img
                  src="/assets/analytics-dashboard_variant_1.jpg"
                  alt="Data Analytics"
                  className="rounded-2xl shadow-2xl border border-[#c9a961]/20"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-center font-serif text-[#c9a961]">The Data Challenge</h2>
            <p className="text-lg text-gray-200 mb-8 text-center">
              Organizations are drowning in data but starving for insights. Siloed systems, manual reporting,
              and lack of real-time visibility prevent businesses from making data-driven decisions quickly and confidently.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { stat: '73%', label: 'of data goes unused' },
                { stat: '5-10 hours', label: 'weekly on manual reports' },
                { stat: '40%', label: 'of decisions lack data backing' },
              ].map((item, index) => (
                <Card key={index} className="luxury-card">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-red-400 mb-2 font-serif">{item.stat}</div>
                    <div className="text-sm text-gray-200">{item.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Capabilities */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Analytics Capabilities</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Comprehensive BI solutions powered by AI and advanced analytics
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mb-4">
                      <capability.icon className="w-6 h-6 text-[#0f1d33]" />
                    </div>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-200">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Features Grid */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center font-serif text-[#c9a961]">Platform Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center bg-[#0a1628]/60 border border-[#c9a961]/20 p-4 rounded-lg hover:border-[#c9a961]/40 transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-lg flex items-center justify-center mr-3">
                    <span className="text-[#0f1d33] text-sm font-bold">✓</span>
                  </div>
                  <span className="font-medium text-white">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Use Cases */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 font-serif text-[#c9a961]">Analytics Use Cases</h2>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Industry-specific solutions delivering measurable business impact
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-xl font-serif text-[#c9a961]">{useCase.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-200">{useCase.description}</p>
                    <div className="pt-4 border-t border-[#c9a961]/20">
                      <div className="text-sm font-semibold mb-3 text-[#c9a961]">Key Metrics:</div>
                      <ul className="space-y-2">
                        {useCase.metrics.map((metric, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-200">
                            <span className="text-[#c9a961] mr-2">•</span>
                            {metric}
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
      </FadeInSection>

      {/* Case Study */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-4xl">
            <Card className="luxury-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8">
                  <div className="text-sm font-semibold text-[#c9a961] mb-2">ILLUSTRATIVE SCENARIO</div>
                  <h3 className="text-2xl font-bold mb-4 font-serif text-white">Analytics for a Healthcare Network</h3>
                  <p className="text-gray-200 mb-6">
                    A representative build: a unified analytics platform for a multi-site healthcare
                    scenario, integrating data from many systems into real-time insights across patient
                    care, operations, and finances.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Challenge</div>
                      <p className="text-sm text-gray-200">Fragmented data across multiple systems preventing holistic view</p>
                    </div>
                    <div>
                      <div className="text-sm text-[#c9a961] mb-1">Solution</div>
                      <p className="text-sm text-gray-200">Unified analytics platform with real-time dashboards and predictive models</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] p-8 text-[#0f1d33] flex flex-col justify-center">
                  <h4 className="text-lg font-semibold mb-6 font-serif">Results</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-3xl font-bold">20–30%</div>
                      <div className="text-sm opacity-80">Faster Clinical Decisions</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">15–25%</div>
                      <div className="text-sm opacity-80">Operational Cost Reduction</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">80–90%</div>
                      <div className="text-sm opacity-80">Faster Reporting</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <p className="text-center text-xs text-gray-500 mt-6">
              Illustrative scenario based on typical outcomes — not a specific client engagement.
            </p>
          </div>
        </section>
      </FadeInSection>

      {/* How We Build It */}
      <FadeInSection>
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">How We Build It</h2>
            </div>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <p className="text-gray-200 leading-relaxed">
                  Our data pipelines are built with Python-based ETL jobs that ingest from your databases,
                  SaaS APIs, or flat files into a centralised store — typically <strong className="text-white">Supabase</strong>,
                  BigQuery, or Postgres. Dashboards are built in <strong className="text-white">Metabase</strong>, Looker Studio, or
                  custom React components backed by a <strong className="text-white">FastAPI</strong> layer. For predictive models
                  we use scikit-learn or LightGBM for tabular data, and <strong className="text-white">OpenAI's frontier models</strong> or
                  <strong className="text-white"> Anthropic's Claude</strong> for natural-language-over-data queries (text-to-SQL, automated narrative
                  summaries). Pipelines are scheduled via <strong className="text-white">n8n</strong> or Airflow and monitored with
                  data-quality checks so stale or malformed data never silently corrupts a report.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </FadeInSection>

      {/* FAQ */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-br from-[#c9a961]/5 via-[#1a2744]/50 to-transparent">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center font-serif text-[#c9a961]">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-[#c9a961]/20 rounded-lg px-6 bg-[#0a1628]/40">
                  <AccordionTrigger className="text-left font-semibold text-white hover:text-[#c9a961]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-200">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </FadeInSection>

      {/* CTA */}
      <CTASection
        title="Ready to Put Your Data to Work?"
        description="Let's build a custom analytics solution that delivers the insights you need to drive growth."
        primaryButtonText="Schedule Demo"
        primaryButtonLink="/contact"
      />

      <Footer />
    </div>
  );
}

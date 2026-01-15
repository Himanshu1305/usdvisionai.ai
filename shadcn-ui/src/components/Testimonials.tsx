import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import FadeInSection from './FadeInSection';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Solutions',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      rating: 5,
      text: "USD VISION AI transformed our customer support. We went from 12-hour response times to instant replies. Our support costs dropped by 65%, and customer satisfaction scores jumped from 3.2 to 4.8 stars. The AI chatbot handles 80% of inquiries perfectly.",
      results: 'Saved $45K annually • 65% cost reduction • 4.8★ satisfaction',
    },
    {
      name: 'Michael Chen',
      role: 'Founder',
      company: 'Real Estate Pro',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      rating: 5,
      text: "The lead generation automation is a game-changer. We used to spend 20 hours a week manually researching prospects and sending cold emails. Now it's all automated, and we're getting 3x more qualified leads. Closed $180K in deals in the first quarter alone.",
      results: '$180K in new revenue • 3x more qualified leads • 20 hours saved weekly',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Director',
      company: 'GrowthHub Agency',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      rating: 5,
      text: "Content marketing automation saved our sanity. We were struggling to post consistently across 5 platforms. Now AI generates our content, schedules everything, and our engagement is up 140%. We're publishing 4x more content with the same team size.",
      results: '140% engagement increase • 4x content output • 25 hours saved weekly',
    },
    {
      name: 'David Thompson',
      role: 'Operations Manager',
      company: 'LogiFlow Inc',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      rating: 5,
      text: "Workflow automation eliminated so many bottlenecks. Tasks that took 3 days now happen in 30 minutes. Our team can finally focus on strategic work instead of data entry and manual processes. ROI was positive within 6 weeks.",
      results: '90% faster processing • $38K saved annually • ROI in 6 weeks',
    },
    {
      name: 'Jennifer Lee',
      role: 'Practice Manager',
      company: 'HealthCare Partners',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
      rating: 5,
      text: "The voice AI system handles appointment scheduling 24/7. Patients can book, reschedule, or cancel anytime without calling during office hours. No-show rates dropped by 40%, and our front desk staff can focus on in-person patient care.",
      results: '40% fewer no-shows • 24/7 availability • Staff time freed up',
    },
    {
      name: 'Robert Martinez',
      role: 'Founder',
      company: 'Legal Advisors Group',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
      rating: 5,
      text: "Document intelligence changed everything. We process 500+ contracts monthly, and AI extracts all key terms automatically. What used to take 2 paralegals 80 hours now takes 4 hours to review. Accuracy is actually better than manual processing.",
      results: '95% time saved on document processing • 500+ contracts/month • Higher accuracy',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#c9a961]/5 to-transparent">
      <div className="container mx-auto max-w-6xl">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[#c9a961]">
              Real Results From Real Clients
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Don't just take our word for it—see what our clients have achieved with AI automation
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <Card className="luxury-card h-full hover:scale-105 transition-transform duration-300">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-2 border-[#c9a961]/30"
                    />
                    <div>
                      <h3 className="font-semibold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                      <p className="text-sm text-[#c9a961]">{testimonial.company}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#c9a961] text-[#c9a961]" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-[#c9a961]/20 mb-4" />

                  <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
                    {testimonial.text}
                  </p>

                  <div className="pt-4 border-t border-[#c9a961]/20">
                    <p className="text-sm font-semibold text-[#c9a961]">
                      {testimonial.results}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
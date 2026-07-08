import { useState } from 'react';
import { toast } from 'sonner';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  // TODO: re-wire to /api/contact once RESEND_API_KEY is configured in Cloudflare.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, company, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }
    const subject = `Business Enquiry — ${name.trim()}${company.trim() ? `, ${company.trim()}` : ''}`;
    const body = [
      message.trim(),
      '',
      '---',
      `From: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : '',
    ].filter((l) => l !== undefined).join('\n');
    window.location.href = `mailto:contact@usdvisionai.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Thanks — your email client has opened with your message ready to send.");
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Contact Us - USD VISION AI"
        description="Get in touch with USD VISION AI. Schedule a free consultation to discuss how AI automation can transform your business. We respond within 24 hours."
        keywords="contact USD VISION AI, AI consultation, business automation inquiry, AI services contact"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-serif">
            Let's <span className="gradient-text">Talk</span>
          </h1>
          <p className="text-xl text-gray-100">
            Tell us about your business and we'll show you how AI can help
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="luxury-card">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#c9a961]">Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Smith"
                      className="bg-transparent/50 border-[#c9a961]/20 text-white focus:border-[#c9a961]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#c9a961]">Email *</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="bg-transparent/50 border-[#c9a961]/20 text-white focus:border-[#c9a961]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#c9a961]">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your Company"
                      className="bg-transparent/50 border-[#c9a961]/20 text-white focus:border-[#c9a961]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[#c9a961]">Message *</label>
                    <Textarea
                      required
                      className="min-h-32 bg-transparent/50 border-[#c9a961]/20 text-white focus:border-[#c9a961]"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your business and what you'd like to automate..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full btn-premium py-6 rounded-full">
                    Send Message
                  </Button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-500">
                  Prefer email?{' '}
                  <a href="mailto:contact@usdvisionai.com" className="text-[#c9a961] hover:underline">
                    Write to us at contact@usdvisionai.com
                  </a>
                </p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="luxury-card">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#c9a961]/20">
                      <Mail className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-[#c9a961] font-serif">Email Us</h3>
                      <p className="text-gray-100">contact@usdvisionai.com</p>
                      <p className="text-sm text-gray-500 mt-2">We respond within 24 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="luxury-card">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#c9a961]/20">
                      <MessageSquare className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 text-[#c9a961] font-serif">Quick Response</h3>
                      <p className="text-gray-100">
                        Most inquiries are answered the same day. We'll schedule a call if needed.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-gradient-to-br from-[#c9a961]/10 to-purple-500/10 border border-[#c9a961]/20 rounded-2xl p-8">
                <h3 className="font-semibold text-lg mb-3 text-[#c9a961] font-serif">What Happens Next?</h3>
                <ol className="space-y-3 text-gray-100">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-[#c9a961]">1.</span>
                    <span>We'll review your message and respond within 24 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-[#c9a961]">2.</span>
                    <span>We'll schedule a brief call to understand your needs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-[#c9a961]">3.</span>
                    <span>We'll propose a solution with clear pricing and timeline</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
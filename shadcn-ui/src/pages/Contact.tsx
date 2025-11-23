import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

export default function Contact() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! Our team will contact you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Let's{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Talk
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to transform your business with AI? Get in touch with our team to discuss your project.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    Email Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">info@usdvisionai.com</p>
                  <p className="text-gray-600">sales@usdvisionai.com</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-blue-600" />
                    Call Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am-6pm PST</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    Visit Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">123 AI Street</p>
                  <p className="text-gray-600">San Francisco, CA 94105</p>
                  <p className="text-gray-600">United States</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    Book a Meeting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-3">Schedule a consultation with our team</p>
                  <Button variant="outline" className="w-full">
                    View Calendar
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Multi-step Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Request a Proposal</CardTitle>
                  <div className="flex items-center gap-2 mt-4">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className={`flex-1 h-2 rounded-full ${
                          s <= step ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Step {step} of 3</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit}>
                    {step === 1 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Full Name *</label>
                          <Input
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Email *</label>
                          <Input
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@company.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Company *</label>
                          <Input
                            required
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Phone</label>
                          <Input
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Service Interested In *</label>
                          <select
                            required
                            className="w-full p-2 border rounded-lg"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          >
                            <option value="">Select a service</option>
                            <option>AI Software Development</option>
                            <option>AI Automation & Workflow</option>
                            <option>Data Analytics & BI</option>
                            <option>AI Content Studio</option>
                            <option>AI Consulting & Strategy</option>
                            <option>Not Sure / Multiple Services</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Budget Range</label>
                          <select
                            className="w-full p-2 border rounded-lg"
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          >
                            <option value="">Select budget range</option>
                            <option>Under $50K</option>
                            <option>$50K - $100K</option>
                            <option>$100K - $250K</option>
                            <option>$250K - $500K</option>
                            <option>$500K+</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Timeline</label>
                          <select
                            className="w-full p-2 border rounded-lg"
                            value={formData.timeline}
                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          >
                            <option value="">Select timeline</option>
                            <option>Urgent (1-2 months)</option>
                            <option>Soon (3-6 months)</option>
                            <option>Planning (6-12 months)</option>
                            <option>Exploring (12+ months)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Project Details *
                          </label>
                          <Textarea
                            required
                            className="min-h-32"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Tell us about your project, goals, and any specific requirements..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Attach RFP or Documents (Optional)
                          </label>
                          <input
                            type="file"
                            className="w-full p-2 border rounded-lg"
                            multiple
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Accepted formats: PDF, DOC, DOCX (Max 10MB)
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 mt-6">
                      {step > 1 && (
                        <Button type="button" variant="outline" onClick={handleBack} className="flex-1">
                          Back
                        </Button>
                      )}
                      {step < 3 ? (
                        <Button type="button" onClick={handleNext} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
                          Next
                        </Button>
                      ) : (
                        <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
                          Submit Request
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
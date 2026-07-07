import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, BarChart3, Workflow, Sparkles } from 'lucide-react';

export default function Demo() {
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI assistant. How can I help you today?' }
  ]);

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    setChatMessages([...chatMessages, 
      { role: 'user', content: chatInput },
      { role: 'assistant', content: 'This is a demo response. In production, this would be powered by advanced AI models providing intelligent, context-aware responses.' }
    ]);
    setChatInput('');
  };

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Live AI Demo | USD Vision AI"
        description="Try our AI chatbot, analytics, and automation demos live. See exactly how USD Vision AI's solutions would work inside your business — no sign-up required."
        keywords="AI demo, AI chatbot demo, AI automation demo, try AI free, AI proof of concept"
      />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Experience Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore interactive demos showcasing the power of our AI technologies
          </p>
        </div>
      </section>

      {/* Demo Tabs */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="chatbot" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="automation">Automation</TabsTrigger>
              <TabsTrigger value="content">Content Gen</TabsTrigger>
            </TabsList>

            {/* Chatbot Demo */}
            <TabsContent value="chatbot">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                    <CardTitle>AI-Powered Chatbot Demo</CardTitle>
                  </div>
                  <p className="text-sm text-gray-600">
                    Experience intelligent conversation with context-aware responses
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4 bg-gray-50">
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                        <div className={`inline-block p-3 rounded-lg max-w-xs ${
                          msg.role === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-white border text-gray-800'
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                    />
                    <Button onClick={handleChatSubmit}>Send</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Demo */}
            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    <CardTitle>Analytics Dashboard Preview</CardTitle>
                  </div>
                  <p className="text-sm text-gray-600">
                    Real-time data visualization and insights
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    {[
                      { label: 'Total Revenue', value: '$2.4M', change: '+12.5%' },
                      { label: 'Active Users', value: '45,231', change: '+8.2%' },
                      { label: 'Conversion Rate', value: '3.24%', change: '+0.8%' },
                    ].map((metric, idx) => (
                      <Card key={idx}>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
                          <div className="text-2xl font-bold">{metric.value}</div>
                          <div className="text-sm text-green-600">{metric.change}</div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-8 text-center">
                    <p className="text-gray-600">Interactive charts and graphs would be displayed here</p>
                    <p className="text-sm text-gray-500 mt-2">Real-time data updates • Custom visualizations • Predictive analytics</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Automation Demo */}
            <TabsContent value="automation">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Workflow className="w-6 h-6 text-purple-600" />
                    <CardTitle>Workflow Automation Preview</CardTitle>
                  </div>
                  <p className="text-sm text-gray-600">
                    Visualize automated business processes
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { step: 'Document Upload', status: 'Completed', time: '0.5s' },
                      { step: 'Data Extraction', status: 'Completed', time: '1.2s' },
                      { step: 'Validation', status: 'In Progress', time: '0.8s' },
                      { step: 'System Integration', status: 'Pending', time: '-' },
                      { step: 'Notification', status: 'Pending', time: '-' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            item.status === 'Completed' ? 'bg-green-100 text-green-600' :
                            item.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                            'bg-gray-100 text-gray-100'
                          }`}>
                            {idx + 1}
                          </div>
                          <div>
                            <div className="font-semibold">{item.step}</div>
                            <div className="text-sm text-gray-600">{item.status}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">{item.time}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Generation Demo */}
            <TabsContent value="content">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-purple-600" />
                    <CardTitle>AI Content Generator</CardTitle>
                  </div>
                  <p className="text-sm text-gray-600">
                    Generate marketing content with AI
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Content Type</label>
                      <select className="w-full p-2 border rounded-lg">
                        <option>Social Media Post</option>
                        <option>Blog Article</option>
                        <option>Product Description</option>
                        <option>Email Campaign</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Topic / Keywords</label>
                      <Input placeholder="Enter your topic or keywords..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Tone</label>
                      <select className="w-full p-2 border rounded-lg">
                        <option>Professional</option>
                        <option>Casual</option>
                        <option>Enthusiastic</option>
                        <option>Informative</option>
                      </select>
                    </div>
                    <Button className="w-full">Generate Content</Button>
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                      <p className="text-sm text-gray-600 mb-2">Generated Content Preview:</p>
                      <Textarea 
                        className="min-h-32" 
                        placeholder="AI-generated content will appear here..."
                        readOnly
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Deploy These Solutions?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can customize these AI capabilities for your specific needs.
          </p>
          <a href="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
              Schedule Consultation
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
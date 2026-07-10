import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import FadeInSection from '@/components/FadeInSection';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Send, Bot, User, Loader2 } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };

const SUGGESTED = [
  'How could AI help a real estate agency?',
  'What automation saves the most time in retail?',
  'How much does AI chatbot implementation cost?',
];

const OPENING: Message = {
  role: 'assistant',
  content: "Hi! Ask me how AI automation could work for your business — try \"How could AI help a real estate agency?\"",
};

export default function Demo() {
  const [messages, setMessages] = useState<Message[]>([OPENING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const dispatchAiThinking = (active: boolean) => {
    window.dispatchEvent(new CustomEvent('ai-thinking', { detail: { active } }));
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading || limitReached) return;

    const userMsg: Message = { role: 'user', content: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setError(null);
    dispatchAiThinking(true);

    const conversationMessages = nextMessages.filter(m => m !== OPENING);

    if (conversationMessages.length > 12) {
      setLimitReached(true);
      setLoading(false);
      dispatchAiThinking(false);
      return;
    }

    try {
      const res = await fetch('/api/demo-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 400 && data.error?.includes('limit')) {
          setLimitReached(true);
        } else {
          setError(data.error ?? 'Something went wrong. Please try again.');
        }
        setLoading(false);
        dispatchAiThinking(false);
        return;
      }

      const aiMsg: Message = { role: 'assistant', content: data.reply };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      setError('Our demo is taking a break — contact us for a live walkthrough.');
    } finally {
      setLoading(false);
      dispatchAiThinking(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const userMessageCount = messages.filter(m => m.role === 'user').length;

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title="Live AI Demo | USD Vision AI"
        description="Chat with our AI assistant to see how AI automation could work for your business. Ask about real estate, healthcare, retail, or any industry — no sign-up required."
        keywords="AI demo, AI chatbot demo, AI automation demo, try AI free, AI business assistant"
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <FadeInSection>
            <h1 className="text-5xl md:text-6xl font-bold mb-5 font-serif">
              Talk to our{' '}
              <span className="gradient-text">AI assistant</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Ask how AI automation could work for your specific business. Real answers, not a scripted demo.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Chat */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <FadeInSection>
            <Card className="luxury-card">
              <CardContent className="p-0">
                {/* Chat header */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-[#c9a961]/20">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">USD Vision AI Assistant</p>
                    <p className="text-xs text-gray-400">Built on our production AI stack</p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400">Live</span>
                  </div>
                </div>

                {/* Messages */}
                <div className="h-[420px] overflow-y-auto px-6 py-5 space-y-4">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                        msg.role === 'user'
                          ? 'bg-[#c9a961]/20 border border-[#c9a961]/30'
                          : 'bg-gradient-to-br from-[#c9a961] to-[#9d7e3a]'
                      }`}>
                        {msg.role === 'user'
                          ? <User className="w-4 h-4 text-[#c9a961]" />
                          : <Bot className="w-4 h-4 text-black" />
                        }
                      </div>
                      <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#c9a961]/15 border border-[#c9a961]/25 text-white rounded-tr-sm'
                          : 'bg-[rgba(30,58,95,0.7)] border border-[#c9a961]/15 text-gray-100 rounded-tl-sm'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {/* Typing indicator */}
                  {loading && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-[#c9a961] to-[#9d7e3a]">
                        <Bot className="w-4 h-4 text-black" />
                      </div>
                      <div className="bg-[rgba(30,58,95,0.7)] border border-[#c9a961]/15 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
                        <Loader2 className="w-4 h-4 text-[#c9a961] animate-spin" />
                        <span className="text-xs text-gray-400 ml-1">Thinking…</span>
                      </div>
                    </div>
                  )}

                  {/* Error state */}
                  {error && (
                    <div className="text-center py-2">
                      <p className="text-sm text-amber-400">{error}</p>
                      <Link to="/contact" className="text-[#c9a961] text-sm underline mt-1 inline-block">
                        Contact us for a live walkthrough →
                      </Link>
                    </div>
                  )}

                  {/* Limit reached */}
                  {limitReached && (
                    <div className="text-center py-3 px-4 bg-[#c9a961]/10 border border-[#c9a961]/20 rounded-xl">
                      <p className="text-sm text-gray-200 mb-2">You've reached the demo limit. Ready to go deeper?</p>
                      <Link to="/contact">
                        <Button size="sm" className="btn-premium">
                          Book a free consultation
                          <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>

                {/* Suggested chips */}
                {userMessageCount === 0 && (
                  <div className="px-6 pb-3 flex flex-wrap gap-2">
                    {SUGGESTED.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="text-xs px-3 py-1.5 bg-[#c9a961]/10 border border-[#c9a961]/25 text-[#c9a961] rounded-full hover:bg-[#c9a961]/20 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input */}
                {!limitReached && (
                  <div className="px-6 pb-5 pt-2 border-t border-[#c9a961]/20">
                    <div className="flex gap-3 items-end">
                      <textarea
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about your business…"
                        rows={2}
                        className="flex-1 resize-none bg-[rgba(30,58,95,0.5)] border border-[#c9a961]/25 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#c9a961]/60 transition-colors"
                        disabled={loading}
                      />
                      <button
                        onClick={() => sendMessage(input)}
                        disabled={loading || !input.trim()}
                        className="w-11 h-11 flex-shrink-0 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-[#c9a961]/30 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                        aria-label="Send"
                      >
                        <Send className="w-4 h-4 text-black" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Press Enter to send • Shift+Enter for new line
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* CTA */}
      <FadeInSection>
        <section className="py-20 px-6 bg-gradient-to-r from-[#c9a961]/10 via-purple-500/10 to-[#c9a961]/10 border-y border-[#c9a961]/20">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4 font-serif text-[#c9a961]">
              Ready to see it in your business?
            </h2>
            <p className="text-lg text-gray-100 mb-8">
              The demo gives you a taste. A free consultation is where we map out exactly what AI can automate for you.
            </p>
            <Link to="/contact">
              <Button size="lg" className="btn-premium text-lg px-8 py-6 rounded-full group">
                Book Free Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
}

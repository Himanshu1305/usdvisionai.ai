import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Sparkles, Clock } from 'lucide-react';

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px] bg-black border-2 border-[#c9a961]/30 p-0 overflow-hidden">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-10"
        >
          <X className="h-4 w-4 text-gray-400" />
          <span className="sr-only">Close</span>
        </button>

        <div className="bg-gradient-to-br from-[#c9a961]/10 via-purple-500/10 to-transparent p-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#c9a961] to-[#9d7e3a] rounded-2xl flex items-center justify-center shadow-lg shadow-[#c9a961]/30">
              <Sparkles className="w-8 h-8 text-black" />
            </div>
          </div>

          <DialogHeader className="text-center space-y-3">
            <DialogTitle className="text-3xl font-bold font-serif gradient-text">
              Wait! Before You Go...
            </DialogTitle>
            <DialogDescription className="text-lg text-gray-300">
              Get a <span className="text-[#c9a961] font-semibold">FREE AI Consultation</span> (worth $500)
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-4">
            <div className="bg-black/50 border border-[#c9a961]/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-[#c9a961]" />
                <span className="text-[#c9a961] font-semibold">Limited Spots Available</span>
              </div>
              <p className="text-gray-400 text-sm">
                Only <span className="text-[#c9a961] font-bold">3 consultation slots</span> left this month. 
                Book now to discover how AI can save you 20+ hours per week.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                Identify automation opportunities in your business
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                Get a custom AI roadmap (no obligation)
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                See potential ROI within 30 minutes
              </div>
            </div>

            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full btn-premium text-lg py-6 rounded-full mt-4">
                Claim Your Free Consultation
              </Button>
            </Link>

            <p className="text-center text-xs text-gray-500 mt-3">
              No credit card required • 30-minute call • Zero pressure
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
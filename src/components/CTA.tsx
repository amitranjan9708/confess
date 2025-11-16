import { Button } from "./ui/button";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";

interface CTAProps {
  onWaitlistClick: () => void;
}

export function CTA({ onWaitlistClick }: CTAProps) {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Floating Icons */}
      <div className="absolute top-20 left-10 opacity-30">
        <Heart className="w-16 h-16 animate-bounce" style={{ animationDuration: '3s' }} />
      </div>
      <div className="absolute bottom-20 right-10 opacity-30">
        <Sparkles className="w-20 h-20 animate-bounce" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
          <Shield className="w-4 h-4" />
          <span>Join 100,000+ Users</span>
        </div>
        
        <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
          Ready to Confess Anonymously?
        </h2>
        
        <p className="text-xl sm:text-2xl text-purple-100 mb-8 max-w-2xl mx-auto">
          Take the first step. Your crush might be waiting for you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button
            size="lg"
            onClick={onWaitlistClick}
            className="bg-white text-purple-600 hover:bg-purple-50 rounded-full px-10 py-7 shadow-2xl hover:shadow-white/20 transition-all group"
          >
            Join the Waitlist
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        <div className="flex items-center justify-center gap-8 text-sm text-purple-100">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Fully Private</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Secure</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Free to Try</span>
          </div>
        </div>
      </div>
    </section>
  );
}
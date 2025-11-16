import { Button } from "./ui/button";
import { Heart, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onWaitlistClick: () => void;
}

export function Hero({ onWaitlistClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-purple-400/5 to-transparent" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Heart className="w-12 h-12 text-purple-500 animate-pulse" />
      </div>
      <div className="absolute top-40 right-20 opacity-20">
        <Sparkles className="w-16 h-16 text-purple-400 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-purple-600">Privacy-First Platform</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-gray-900">
              Confess Anonymously.
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
                Match Privately.
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl">
              Tell us who you like. We only reveal it if they like you too. ❤️
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                onClick={onWaitlistClick}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-6 shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40 transition-all"
              >
                Join the Waitlist
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-purple-200 text-purple-600 hover:bg-purple-50 rounded-full px-8 py-6"
              >
                How It Works
              </Button>
            </div>
            
            <div className="flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Fully Private</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Free to Try</span>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-purple-600 rounded-3xl blur-3xl opacity-20 animate-pulse" />
            <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-100">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600711416054-ef1cfc2c1dba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMG1vY2t1cCUyMHB1cnBsZSUyMGdyYWRpZW50fGVufDF8fHx8MTc2MzEwMzExMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Confession Platform Preview"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-purple-100 animate-bounce" style={{ animationDuration: '3s' }}>
                <Heart className="w-8 h-8 text-purple-600 fill-purple-600" />
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-600 to-purple-500 rounded-2xl p-4 shadow-xl animate-bounce" style={{ animationDuration: '3s', animationDelay: '0.5s' }}>
                <span className="text-white">It's a Match! 🎉</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { Shield, Lock, Eye, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: Shield,
    text: "We never store others' personal data",
  },
  {
    icon: Lock,
    text: "Confessions are hashed and anonymous",
  },
  {
    icon: CheckCircle,
    text: "GDPR & DPDP compliant",
  },
  {
    icon: Eye,
    text: "No stalking, no exposure, no risks",
  },
];

export function Privacy() {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Shield className="w-4 h-4" />
              <span>Privacy-First by Design</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl mb-6">
              Privacy-First by Design 🔐
            </h2>
            
            <p className="text-xl text-purple-100 mb-8">
              Your privacy is our priority. We've built the platform from the ground up with security and anonymity at its core.
            </p>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <p className="text-lg pt-1.5">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1599350686877-382a54114d2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YWN5JTIwc2VjdXJpdHklMjBzaGllbGR8ZW58MXx8fHwxNzYzMTAzMTEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Privacy and Security"
                className="w-full h-auto rounded-2xl"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white text-purple-600 rounded-2xl px-6 py-3 shadow-2xl">
              <p className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                <span>Bank-Level Encryption</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

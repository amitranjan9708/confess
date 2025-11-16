import { FileText, Shield, Heart } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Enter Details of Your Crush",
    description: "Share basic info: Name, School/College/Office, Class, City. That's all we need.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Shield,
    title: "We Convert It Into a Secure Hash",
    description: "Your confession becomes an anonymous identity hash. No personal data stored anywhere.",
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    icon: Heart,
    title: "If They Confess Back, It's a Match!",
    description: "Only if both of you confess about each other, the magic happens. Mutual reveal only. 🎉",
    gradient: "from-pink-500 to-purple-500",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to confess anonymously and match privately
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-purple-100 hover:shadow-xl transition-all hover:-translate-y-2 duration-300">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full flex items-center justify-center text-white shadow-lg">
                  {index + 1}
                </div>
                
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl mb-3 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Connector Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-300 to-purple-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

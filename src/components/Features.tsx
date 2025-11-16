import { MessageSquare, Hash, Shield, Heart, UserCheck, Building2 } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Anonymous Confessions",
    description: "Share your feelings without revealing your identity until it's mutual.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Heart,
    title: "Pre-Signup Matching",
    description: "Confess before they even join. We'll notify both when there's a match.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Hash,
    title: "Hashed Identity Privacy",
    description: "Advanced cryptography ensures your confession stays encrypted and anonymous.",
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    icon: UserCheck,
    title: "Real-Life Crush Detection",
    description: "Focus on people you actually know. No random matching, just real connections.",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Shield,
    title: "Mutual Reveal Only",
    description: "Your identity is only revealed if both of you confess about each other.",
    gradient: "from-purple-500 to-violet-500",
  },
  {
    icon: Building2,
    title: "Verified Communities",
    description: "Join verified school, college, or workplace communities for trusted connections.",
    gradient: "from-violet-500 to-purple-500",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Features Built for Privacy ⭐
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to confess safely and match privately
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 border border-purple-100 hover:border-purple-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

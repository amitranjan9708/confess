import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Finally, a safe way to confess! I was always too scared to tell my crush, but this app made it so easy and private.",
    author: "Sarah M.",
    role: "College Student",
    avatar: "SM",
  },
  {
    text: "Matched with someone I liked for 2 years. I can't believe it actually worked! Best day ever! 🎉",
    author: "Alex R.",
    role: "Software Engineer",
    avatar: "AR",
  },
  {
    text: "The privacy model is genius. I felt completely safe the entire time. No awkwardness, just pure magic when we matched.",
    author: "Jordan K.",
    role: "Marketing Manager",
    avatar: "JK",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Real Stories, Real Matches ❤️
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands who found their match anonymously
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 border border-purple-100 hover:border-purple-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-purple-500 text-purple-500" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-purple-100">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full flex items-center justify-center text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

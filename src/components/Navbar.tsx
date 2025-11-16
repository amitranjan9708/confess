import { Button } from "./ui/button";
import { Heart } from "lucide-react";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Privacy", href: "#privacy" },
  { name: "Testimonials", href: "#testimonials" },
];

interface NavbarProps {
  onWaitlistClick: () => void;
}

export function Navbar({ onWaitlistClick }: NavbarProps) {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
      <div className="bg-white/70 backdrop-blur-xl border border-purple-200/50 rounded-full shadow-lg shadow-purple-100/50 px-6 py-3">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-gray-900 hidden sm:block">ConfessMatch</span>
          </a>
          
          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-purple-600 transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          {/* CTA Button */}
          <Button 
            size="sm"
            onClick={onWaitlistClick}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6 shadow-lg shadow-purple-600/30 flex-shrink-0"
          >
            Join Waitlist
          </Button>
        </div>
      </div>
    </nav>
  );
}
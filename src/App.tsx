import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Privacy } from "./components/Privacy";
import { Features } from "./components/Features";
import { UIPreview } from "./components/UIPreview";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { WaitlistModal } from "./components/WaitlistModal";
import { useState } from "react";

export default function App() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <Navbar onWaitlistClick={() => setWaitlistOpen(true)} />
      <Hero onWaitlistClick={() => setWaitlistOpen(true)} />
      <HowItWorks />
      <Privacy />
      <Features />
      <UIPreview />
      <Testimonials />
      <CTA onWaitlistClick={() => setWaitlistOpen(true)} />
      <Footer />
      <WaitlistModal open={waitlistOpen} onOpenChange={setWaitlistOpen} />
    </div>
  );
}
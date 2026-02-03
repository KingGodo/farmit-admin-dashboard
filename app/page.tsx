// src/app/landing/page.tsx
import Hero from "@/components/landing/sections/hero";
import Features from "@/components/landing/sections/features";
import HowItWorks from "@/components/landing/sections/howItWorks";
import Stats from "@/components/landing/sections/stats";
import Testimonials from "@/components/landing/sections/testimonials";
import CTA from "@/components/landing/sections/cta";
import Navbar from "@/components/landing/sections/nav";
import Footer from "@/components/landing/sections/footer";

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Hero / Banner */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* How It Works */}
      <HowItWorks />

      {/* Stats Section */}
      <Stats />

      {/* Testimonials (optional) */}
      <Testimonials />

      {/* Call to Action */}
      <CTA />

      {/* Footer */}
      <Footer />
    </div>
  );
}

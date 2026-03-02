"use client";

import { motion } from "framer-motion";
import { Footer } from "@/components/layout/Footer";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { Services } from "@/components/sections/Services";
import { Location } from "@/components/sections/Location";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { TeamSection } from "@/components/sections/TeamSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { FAQSection } from "@/components/sections/FAQSection";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Top Emergency Banner */}
      <EmergencyBanner />

      {/* Navigation - Sticky below banner */}
      <Navbar />

      {/* Hero Section with Booking Form */}
      <HeroCarousel />

      {/* Stats Counter */}
      <StatsCounter />

      {/* Why Choose Us - 3 Slides */}
      <WhyChooseUs />

      {/* Team Section */}
      <TeamSection />

      {/* Services Section */}
      <Services />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Testimonials */}
      <Testimonials />

      {/* About Section */}
      <AboutSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Location Section */}
      <Location />

      {/* Footer */}
      <Footer />

      {/* Floating Call Button for Mobile */}
      <motion.a
        href="tel:+919876543210"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-6 right-6 z-50 md:hidden bg-[#D4AF37] hover:bg-[#B8962E] text-[#0B2447] p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Call us"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </motion.a>
    </main>
  );
}

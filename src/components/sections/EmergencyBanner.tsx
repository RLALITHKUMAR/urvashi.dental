"use client";

import { motion } from "framer-motion";
import { Phone, Clock, MapPin } from "lucide-react";

export function EmergencyBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#0B2447] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-2.5 gap-2 sm:gap-4">
          {/* Left - Location & Hours */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-1 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-white/90">Mysuru, Karnataka</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-white/90">Mon - Sat: 9AM - 7PM</span>
            </div>
          </div>

          {/* Right - Phone */}
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 text-sm font-medium hover:text-[#D4AF37] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>Emergency: +91 98765 43210</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

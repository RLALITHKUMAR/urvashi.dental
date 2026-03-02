"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Award, CheckCircle2, Leaf, Sparkles, BadgeCheck } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "ISO Certified",
    description: "International Quality Standards",
  },
  {
    icon: Award,
    title: "Best Dental Clinic",
    description: "Mysuru 2023 Award",
  },
  {
    icon: CheckCircle2,
    title: "Sterilized Equipment",
    description: "100% Hygiene Guarantee",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Sustainable Practices",
  },
  {
    icon: Sparkles,
    title: "Premium Materials",
    description: "Imported Quality Products",
  },
  {
    icon: BadgeCheck,
    title: "KDC Registered",
    description: "Karnataka Dental Council",
  },
];

const insurancePartners = [
  "Star Health",
  "ICICI Lombard",
  "HDFC ERGO",
  "Bajaj Allianz",
  "Religare",
  "New India Assurance",
];

export function TrustBadges() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-royal">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="text-white text-xl md:text-2xl mb-2" >
            Quality You Can Trust
          </h3>
          <p className="text-sky text-sm">Our commitment to excellence</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-3 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
                  <Icon className="w-8 h-8 text-gold group-hover:text-royal transition-colors" />
                </div>
                <h4 className="text-white font-medium text-sm mb-1">{badge.title}</h4>
                <p className="text-sky text-xs">{badge.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Insurance Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <p className="text-center text-sky text-sm mb-4">Insurance Partners</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {insurancePartners.map((partner, index) => (
              <div
                key={index}
                className="bg-white/10 px-4 py-2 rounded-lg text-white text-sm font-medium hover:bg-white/20 transition-colors cursor-default"
              >
                {partner}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Stethoscope,
  Sparkles,
  Scissors,
  Smile,
  Shield,
  Heart,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Root Canal Treatment",
    description:
      "Painless root canal therapy using advanced rotary instruments and microscope-guided precision.",
    color: "from-royal to-royal-light",
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    description:
      "Professional whitening treatments for a radiant, confident smile. Up to 8 shades brighter.",
    color: "from-gold to-gold-light",
  },
  {
    icon: Scissors,
    title: "Dental Implants",
    description:
      "Permanent tooth replacement with titanium implants. Restore your smile with natural-looking results.",
    color: "from-sky to-sky-light",
  },
  {
    icon: Smile,
    title: "Braces & Aligners",
    description:
      "Traditional braces and invisible aligners for perfect teeth alignment at any age.",
    color: "from-royal-light to-sky",
  },
  {
    icon: Shield,
    title: "Preventive Care",
    description:
      "Comprehensive check-ups, cleanings, and preventive treatments for lifelong oral health.",
    color: "from-gold-light to-royal",
  },
  {
    icon: Heart,
    title: "Pediatric Dentistry",
    description:
      "Gentle, child-friendly dental care in a fun, non-intimidating environment.",
    color: "from-sky to-gold",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 md:py-32 bg-gradient-to-b from-clinical to-white overflow-hidden"
    >
      <div className="container mx-auto px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Clinical Excellence
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-slate-600">
            Comprehensive dental care using the latest technology and techniques,
            delivered with compassion and precision.
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scrolling Cards */}
      <div className="horizontal-scroll pb-8">
        <div className="flex gap-6 px-4 md:px-8 lg:px-16">
          {/* First set of cards */}
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              index={index}
              isInView={isInView}
            />
          ))}
          {/* Duplicate for seamless loop effect */}
          {services.map((service, index) => (
            <ServiceCard
              key={`dup-${index}`}
              service={service}
              index={index + services.length}
              isInView={isInView}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="text-center mt-12"
      >
        <button
          onClick={() => {
            const element = document.querySelector("#location");
            element?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 text-royal font-medium hover:text-gold transition-colors group"
        >
          View All Services
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
}

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
  isInView: boolean;
}

function ServiceCard({ service, index, isInView }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex-shrink-0 w-72 md:w-80"
    >
      <div className="h-full bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer">
        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <h3
          className="text-xl font-semibold text-royal mb-3"
          
        >
          {service.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          {service.description}
        </p>

        {/* Learn More */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <span className="text-gold text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Learn More
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

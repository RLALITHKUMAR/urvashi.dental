"use client";

import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Heart,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

const treatments = [
  "Root Canal",
  "Dental Implants",
  "Teeth Whitening",
  "Braces",
  "General Check-up",
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <LogoMark className="w-10 h-12 text-gold" />
              <div>
                <h3
                  className="text-xl font-bold"
                  
                >
                  NINAN&apos;S
                </h3>
                <p className="text-xs tracking-[0.2em] text-slate-400 uppercase">
                  Dental Clinic
                </p>
              </div>
            </motion.div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing exceptional dental care in Mysuru since 1995. Your smile
              is our masterpiece.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gold flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-6"
            >
              Quick Links
            </motion.h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-400 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-6"
            >
              Treatments
            </motion.h4>
            <ul className="space-y-3">
              {treatments.map((treatment, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-slate-400 text-sm">{treatment}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold text-sm tracking-[0.2em] uppercase font-medium mb-6"
            >
              Contact
            </motion.h4>
            <ul className="space-y-4">
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-3"
              >
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  Door No 19, Block No 8, Divya Complex, Dr Rajkumar Rd, JSS
                  Layout, Mysuru 570029
                </span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3"
              >
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-slate-400 hover:text-gold transition-colors text-sm"
                >
                  +91 98765 43210
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:info@ninansdental.com"
                  className="text-slate-400 hover:text-gold transition-colors text-sm"
                >
                  info@ninansdental.com
                </a>
              </motion.li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Ninan&apos;s Dental Clinic. All rights
              reserved.
            </p>
            <p className="text-slate-500 text-sm flex items-center gap-1">
              Crafted with <Heart className="w-4 h-4 text-red-500" /> in Mysuru
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

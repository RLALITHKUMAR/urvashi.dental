"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, Mail, ExternalLink } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value:
      "Door No 19, Block No 8, Divya Complex, Dr Rajkumar Rd, JSS Layout, Mysuru, Karnataka 570029",
    link: "https://maps.google.com/?q=Ninan's+Dental+Clinic+Mysuru",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed",
    link: null,
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@ninansdental.com",
    link: "mailto:info@ninansdental.com",
  },
];

export function Location() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [isCardHovered, setIsCardHovered] = useState(false);

  return (
    <section
      ref={sectionRef}
      id="location"
      className="py-20 md:py-32 bg-royal relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            The Angles
          </span>
          <h2
            className="text-3xl md:text-5xl text-white mt-4 mb-6"
            
          >
            Find Us
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        {/* Asymmetrical Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Address Card - 3D Tilt Effect */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`perspective-1000 ${
              isCardHovered ? "" : "tilt-card"
            }`}
            onMouseEnter={() => setIsCardHovered(true)}
            onMouseLeave={() => setIsCardHovered(false)}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl transition-all duration-500">
              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-gold/20 rounded-xl group-hover:bg-gold/30 transition-colors">
                        <Icon className="w-5 h-5 text-gold" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sky text-sm uppercase tracking-wider mb-1">
                          {item.label}
                        </p>
                        <p className="text-white leading-relaxed">
                          {item.value}
                        </p>
                      </div>
                      {item.link && (
                        <ExternalLink className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                  );

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block hover:bg-white/5 rounded-xl p-2 -m-2 transition-colors"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Decorative element */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sky text-sm">
                  Located in the heart of JSS Layout, easily accessible from all
                  parts of Mysuru.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Google Maps - Squircle Mask */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-4 border border-white/20 shadow-2xl">
              <div className="rounded-2xl overflow-hidden aspect-video md:aspect-[4/3]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.8491623616365!2d76.6378573!3d12.3115614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70381d5a5c59%3A0x8e7d5c5e5a5a5a5a!2sJSS%20Layout%2C%20Mysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125"
                  title="Ninan's Dental Clinic Location"
                />
              </div>

              {/* Map overlay gradient */}
              <div className="absolute bottom-4 left-4 right-4 h-16 bg-gradient-to-t from-royal/50 to-transparent rounded-b-2xl pointer-events-none" />
            </div>

            {/* Directions Button */}
            <motion.a
              href="https://maps.google.com/?q=12.3115614,76.6378573"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gold hover:bg-gold-dark text-royal font-medium px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Users, Clock, Heart } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "28+",
    label: "Years of Excellence",
    description: "Serving Mysuru since 1995",
  },
  {
    icon: Users,
    value: "50,000+",
    label: "Happy Patients",
    description: "Smiles transformed",
  },
  {
    icon: Clock,
    value: "100,000+",
    label: "Procedures Done",
    description: "With precision & care",
  },
  {
    icon: Heart,
    value: "4.9",
    label: "Patient Rating",
    description: "Based on 2000+ reviews",
  },
];

const values = [
  {
    title: "Patient-Centered Care",
    description:
      "Every treatment plan is tailored to your unique needs, ensuring comfort and optimal results.",
  },
  {
    title: "Clinical Excellence",
    description:
      "We invest in the latest technology and continuous training to deliver world-class dental care.",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear explanations, honest recommendations, and no surprises. Your trust is our priority.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Our Story
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            A Legacy of Smiles
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-slate-600 leading-relaxed">
            Founded in 1995 by Dr. Ninan, our clinic has been a cornerstone of
            dental excellence in Mysuru for nearly three decades. We combine
            traditional values of compassionate care with cutting-edge dental
            technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-sky/20 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-royal mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500">{stat.description}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="relative p-6 md:p-8 rounded-2xl border border-slate-200 hover:border-gold/50 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="absolute top-4 left-6 text-6xl text-sky/20 group-hover:text-gold/30 transition-colors">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="pt-8">
                <h3
                  className="text-xl font-semibold text-royal mb-3"
                  
                >
                  {value.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 mb-4">
            Ready to experience the difference?
          </p>
          <button
            onClick={() => {
              const element = document.querySelector("#services");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-royal hover:bg-royal-dark text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore Our Services
          </button>
        </motion.div>
      </div>
    </section>
  );
}

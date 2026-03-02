"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Users, Clock, Star, ThumbsUp, CalendarCheck } from "lucide-react";

interface StatProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  delay: number;
}

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatItem({ icon: Icon, value, suffix, label, delay }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="text-center group"
    >
      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gold/20 to-gold/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-gold" />
      </div>
      <div className="text-4xl md:text-5xl font-bold text-royal mb-2">
        <AnimatedCounter value={value} suffix={suffix} inView={isInView} />
      </div>
      <p className="text-slate-600 font-medium">{label}</p>
    </motion.div>
  );
}

export function StatsCounter() {
  const stats = [
    { icon: Award, value: 28, suffix: "+", label: "Years Experience" },
    { icon: Users, value: 50000, suffix: "+", label: "Happy Patients" },
    { icon: ThumbsUp, value: 99, suffix: "%", label: "Satisfaction Rate" },
    { icon: Star, value: 4.9, suffix: "", label: "Google Rating" },
    { icon: CalendarCheck, value: 100000, suffix: "+", label: "Procedures Done" },
    { icon: Clock, value: 24, suffix: "/7", label: "Emergency Support" },
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Our Achievement
          </span>
          <h2
            className="text-3xl md:text-4xl text-royal mt-4"
            
          >
            Trusted by Thousands
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

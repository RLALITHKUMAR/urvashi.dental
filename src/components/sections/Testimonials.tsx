"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "JSS Layout, Mysuru",
    image: "/images/patient-woman.png",
    rating: 5,
    text: "Dr. Ninan is exceptional! My root canal was completely painless. The clinic is so clean and modern, unlike any dental clinic I've visited before. Highly recommend!",
    treatment: "Root Canal Treatment",
  },
  {
    name: "Rajesh Kumar",
    location: "Kuvempunagar, Mysuru",
    image: "/images/patient-man.png",
    rating: 5,
    text: "I was terrified of dentists until I came here. The staff made me feel so comfortable. My entire family now visits only Ninan's Dental Clinic. Best in Mysuru!",
    treatment: "Dental Implants",
  },
  {
    name: "Anitha R.",
    location: "Saraswathipuram, Mysuru",
    image: "/images/patient-woman.png",
    rating: 5,
    text: "Got my smile makeover done here. The results exceeded my expectations! Dr. Ninan explained everything clearly and the pricing was transparent. No surprises!",
    treatment: "Smile Makeover",
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Patient Reviews
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            What Our Patients Say
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 pt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Treatment Badge */}
              <div className="inline-block bg-sky/20 text-royal text-xs font-medium px-3 py-1 rounded-full mb-4">
                {testimonial.treatment}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-royal">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-medium text-royal">4.9</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-600 text-sm">Based on 2,000+ Google Reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Award, Clock, Heart } from "lucide-react";
import Image from "next/image";

const team = [
  {
    name: "Dr. Ninan Thomas",
    role: "Founder & Chief Dentist",
    image: "/images/hero-doctor.png",
    experience: "28+ Years",
    specialization: "Implantology & Cosmetic Dentistry",
    qualifications: "BDS, MDS, Fellow ICOI",
    description: "With nearly three decades of experience, Dr. Ninan has transformed thousands of smiles. His expertise in implantology and cosmetic dentistry has made him one of Mysuru's most trusted dental surgeons.",
    achievements: [
      "Fellow of International Congress of Oral Implantologists",
      "5000+ Successful Implant Procedures",
      "Pioneer in Painless Dentistry in Mysuru",
    ],
  },
  {
    name: "Dr. Priya Menon",
    role: "Senior Dental Surgeon",
    image: "/images/doctor-female.png",
    experience: "12+ Years",
    specialization: "Root Canal & Restorative Dentistry",
    qualifications: "BDS, MDS",
    description: "Dr. Priya specializes in endodontics and has a gentle approach that puts even the most anxious patients at ease. Her precision in root canal treatments is unmatched.",
    achievements: [
      "Specialized in Microscopic Endodontics",
      "3000+ Successful Root Canals",
      "Expert in Single-Visit RCT",
    ],
  },
  {
    name: "Dr. Rajesh Iyer",
    role: "Oral & Maxillofacial Surgeon",
    image: "/images/doctor-senior.png",
    experience: "18+ Years",
    specialization: "Oral Surgery & Dental Implants",
    qualifications: "BDS, MDS, FDS RCS",
    description: "Dr. Rajesh brings extensive surgical expertise to our team. His calm demeanor and surgical precision make complex procedures seem effortless.",
    achievements: [
      "Fellow of Royal College of Surgeons",
      "Expert in Complex Extractions",
      "Advanced Implant Specialist",
    ],
  },
];

export function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Our Experts
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            Meet Your Dental Care Team
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our team of experienced dentists is committed to providing you with the highest quality dental care in a comfortable and caring environment.
          </p>
        </motion.div>

        <div className="space-y-12">
          {team.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-2/5">
                <div className="relative max-w-sm mx-auto">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Experience Badge */}
                  <div className="absolute -bottom-4 -right-4 bg-gold text-royal px-6 py-3 rounded-2xl shadow-lg font-bold">
                    {doctor.experience}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5">
                <h3
                  className="text-2xl md:text-3xl text-royal mb-2"
                  
                >
                  {doctor.name}
                </h3>
                <p className="text-gold font-medium mb-1">{doctor.role}</p>
                <p className="text-slate-500 text-sm mb-4">{doctor.qualifications}</p>
                
                <p className="text-slate-600 leading-relaxed mb-6">
                  {doctor.description}
                </p>

                <div className="space-y-2 mb-6">
                  {doctor.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-gold" />
                      <span className="text-sm text-slate-700">{achievement}</span>
                    </div>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 bg-sky/20 px-4 py-2 rounded-full">
                  <GraduationCap className="w-4 h-4 text-royal" />
                  <span className="text-sm font-medium text-royal">
                    {doctor.specialization}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

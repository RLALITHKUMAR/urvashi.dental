"use client";

import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <motion.div
      className={`flex items-center gap-2 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Tooth Icon */}
      <svg
        viewBox="0 0 60 80"
        className="h-10 w-8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30 5 C20 5 12 12 10 22 C8 32 5 40 8 52 C10 60 15 75 20 75 C22 75 23 70 25 65 C27 60 28 58 30 58 C32 58 33 60 35 65 C37 70 38 75 40 75 C45 75 50 60 52 52 C55 40 52 32 50 22 C48 12 40 5 30 5 Z"
          stroke="#0B2447"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M22 55 L22 70 L28 55 L28 70"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      
      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-semibold text-royal">NINAN&apos;S</span>
        <span className="text-[10px] tracking-widest text-slate-500 uppercase">Dental Clinic</span>
      </div>
    </motion.div>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30 5 C20 5 12 12 10 22 C8 32 5 40 8 52 C10 60 15 75 20 75 C22 75 23 70 25 65 C27 60 28 58 30 58 C32 58 33 60 35 65 C37 70 38 75 40 75 C45 75 50 60 52 52 C55 40 52 32 50 22 C48 12 40 5 30 5 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M22 55 L22 70 L28 55 L28 70"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

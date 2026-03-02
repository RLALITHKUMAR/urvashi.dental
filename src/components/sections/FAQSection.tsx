"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are your working hours?",
    answer: "We are open Monday to Saturday from 9:00 AM to 7:00 PM. We are closed on Sundays. For dental emergencies, you can call our emergency helpline which is available 24/7.",
  },
  {
    question: "Do you accept dental insurance?",
    answer: "Yes, we accept all major dental insurance plans including Star Health, ICICI Lombard, HDFC ERGO, Bajaj Allianz, and more. Our team will help you with the paperwork and claims process to ensure you get the maximum benefit.",
  },
  {
    question: "Is the dental treatment painful?",
    answer: "Modern dentistry has advanced significantly, and most treatments are now virtually painless. We use the latest anesthetic techniques and technology to ensure your comfort. Many patients are surprised at how comfortable their experience is!",
  },
  {
    question: "How much does a dental implant cost?",
    answer: "Dental implant costs vary depending on the complexity and type of implant needed. We offer competitive pricing with transparent quotes. We also provide EMI options to make treatment affordable. Book a consultation for a personalized treatment plan and cost estimate.",
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes, we understand that dental emergencies can happen anytime. We offer same-day emergency appointments for issues like severe toothache, broken teeth, knocked-out teeth, and dental abscesses. Call our emergency line for immediate assistance.",
  },
  {
    question: "How often should I visit the dentist?",
    answer: "We recommend visiting the dentist every 6 months for regular check-ups and cleanings. However, if you have specific dental conditions like gum disease, more frequent visits may be necessary. Regular visits help catch problems early and maintain your oral health.",
  },
  {
    question: "What safety measures do you follow?",
    answer: "We follow strict sterilization protocols and use hospital-grade disinfectants. All instruments are autoclaved, disposable items are used where possible, and our staff follows rigorous hygiene practices. Your safety is our top priority.",
  },
  {
    question: "Can I book an appointment online?",
    answer: "Yes! You can easily book an appointment through our website by clicking the 'Book Appointment' button. Choose your preferred treatment, date, and time slot, and we'll confirm your appointment via phone call.",
  },
];

export function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Have Questions?
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl px-6 shadow-md hover:shadow-lg transition-shadow border border-slate-100"
              >
                <AccordionTrigger className="text-left py-5 hover:no-underline">
                  <span className="font-semibold text-royal text-lg pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-slate-600 mb-4">Still have questions?</p>
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-dark transition-colors"
          >
            Call us at +91 98765 43210
          </a>
        </motion.div>
      </div>
    </section>
  );
}

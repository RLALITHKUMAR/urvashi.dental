"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Award, Sparkles, Heart } from "lucide-react";
import Image from "next/image";

interface SlideData {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  highlight: string;
}

const slides: SlideData[] = [
  {
    image: "/images/slide-clinic.png",
    title: "Mysuru's Most Trusted Dental Care",
    subtitle: "Why We're Different",
    description: "For over 28 years, we've been the preferred choice for families across Mysuru. Our commitment to excellence has earned us the trust of over 50,000 happy patients who continue to choose us for their dental needs.",
    icon: Award,
    highlight: "50,000+ Happy Patients",
  },
  {
    image: "/images/slide-technology.png",
    title: "Advanced Technology, Painless Care",
    subtitle: "State-of-the-Art Equipment",
    description: "We invest heavily in the latest dental technology including digital X-rays, laser dentistry, and painless injection techniques. This means faster treatments, better results, and a more comfortable experience for you.",
    icon: Sparkles,
    highlight: "Latest Dental Technology",
  },
  {
    image: "/images/slide-happy.png",
    title: "Patient Comfort Comes First",
    subtitle: "Our Promise to You",
    description: "Unlike busy corporate clinics, we take time to listen, explain, and ensure you feel comfortable. Every treatment plan is customized to your needs, budget, and comfort level. Your smile, your way.",
    icon: Heart,
    highlight: "Personalized Care",
  },
];

export function WhyChooseUs() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
    >
      <div className="container mx-auto px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Why Choose Us
          </span>
          <h2
            className="text-3xl md:text-5xl text-royal mt-4 mb-6"
            
          >
            What Makes Us Different
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 px-4 md:px-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="max-w-5xl mx-auto"
                  >
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      {/* Image */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-royal/30 to-transparent" />
                        
                        {/* Badge */}
                        <div className="absolute bottom-4 left-4 bg-gold text-royal px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {slide.highlight}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="text-center md:text-left space-y-4">
                        <span className="text-sky text-sm tracking-[0.2em] uppercase font-medium">
                          {slide.subtitle}
                        </span>
                        <h3
                          className="text-2xl md:text-4xl text-royal"
                          
                        >
                          {slide.title}
                        </h3>
                        <p className="text-slate-600 text-lg leading-relaxed">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 left-2 md:left-8 z-10">
          <button
            onClick={scrollPrev}
            className="p-3 rounded-full bg-white shadow-lg text-royal hover:bg-gold hover:text-white transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-2 md:right-8 z-10">
          <button
            onClick={scrollNext}
            className="p-3 rounded-full bg-white shadow-lg text-royal hover:bg-gold hover:text-white transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === selectedIndex
                  ? "w-12 bg-gold"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

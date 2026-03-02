"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Sparkles,
  Scissors,
  CheckCircle2,
  User,
  Phone,
  Loader2,
  CalendarDays,
  Clock,
  Mail,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Treatment categories
const treatments = [
  {
    id: "general",
    title: "General Dentistry",
    description: "Check-ups, cleanings, fillings, and routine care",
    icon: Stethoscope,
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, smile makeovers",
    icon: Sparkles,
  },
  {
    id: "surgery",
    title: "Oral Surgery",
    description: "Extractions, implants, and surgical procedures",
    icon: Scissors,
  },
];

// Time slots grouped by period
const morningSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"];
const afternoonSlots = ["02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"];

// Form schema
const appointmentSchema = z.object({
  treatment: z.string().min(1, "Please select a treatment"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().min(1, "Please select a time slot"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

export function AppointmentWizard() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      treatment: "",
      date: undefined,
      time: "",
      name: "",
      phone: "",
      email: "",
    },
  });

  const watchedTreatment = watch("treatment");
  const watchedDate = watch("date");
  const watchedTime = watch("time");
  const watchedName = watch("name");

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger("treatment");
    } else if (step === 2) {
      isValid = await trigger(["date", "time"]);
    }
    if (isValid) {
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          treatment: data.treatment,
          date: data.date.toISOString(),
          time: data.time,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to book appointment");
      }

      toast.success("Appointment Booked!", {
        description: "We'll confirm your appointment shortly via phone.",
      });

      setIsSubmitted(true);
    } catch (error) {
      toast.error("Booking Failed", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTreatmentLabel = (id: string) => {
    const treatment = treatments.find(t => t.id === id);
    return treatment?.title || id;
  };

  // Animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="py-8"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2, stiffness: 200 }}
            className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
          >
            <CheckCircle2 className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl text-royal mb-2">
              Appointment Booked!
            </h3>
            <p className="text-slate-600 mb-8">
              We&apos;ll confirm your appointment shortly via phone.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 max-w-md mx-auto text-left border border-slate-200"
          >
            <h4 className="font-medium text-slate-800 mb-4 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-gold" />
              Appointment Details
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-slate-200">
                <span className="text-slate-500 text-sm">Patient</span>
                <span className="font-medium text-slate-800">{watchedName}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-200">
                <span className="text-slate-500 text-sm">Date</span>
                <span className="font-medium text-slate-800">
                  {watchedDate && format(watchedDate, "EEEE, MMM d, yyyy")}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-200">
                <span className="text-slate-500 text-sm">Time</span>
                <span className="font-medium text-slate-800">{watchedTime}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-500 text-sm">Treatment</span>
                <span className="font-medium text-slate-800">
                  {getTreatmentLabel(watchedTreatment)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="py-2">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <motion.div
              className={`relative w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-500 ${
                s === step
                  ? "bg-royal text-white shadow-lg shadow-royal/30"
                  : s < step
                  ? "bg-gradient-to-br from-gold to-gold-dark text-white"
                  : "bg-slate-100 text-slate-400 border-2 border-slate-200"
              }`}
              animate={{ scale: s === step ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {s < step ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </motion.div>
              ) : (
                s
              )}
            </motion.div>
            {s < 3 && (
              <div className="relative w-20 md:w-28 mx-2">
                <div className="h-1 bg-slate-200 rounded-full" />
                <motion.div
                  className="absolute top-0 left-0 h-1 bg-gradient-to-r from-gold to-gold-dark rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: s < step ? "100%" : "0%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Step Labels */}
      <div className="flex justify-center mb-8">
        <div className="flex w-full max-w-md justify-between px-2">
          <span className={`text-xs font-medium ${step >= 1 ? "text-royal" : "text-slate-400"}`}>
            Treatment
          </span>
          <span className={`text-xs font-medium ${step >= 2 ? "text-royal" : "text-slate-400"}`}>
            Schedule
          </span>
          <span className={`text-xs font-medium ${step >= 3 ? "text-royal" : "text-slate-400"}`}>
            Details
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait" custom={step}>
          {/* Step 1: Treatment Selection */}
          {step === 1 && (
            <motion.div
              key="step1"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="space-y-4"
            >
              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-royal mb-2">
                  Select Your Treatment
                </h4>
                <p className="text-slate-500 text-sm">
                  Choose the type of dental care you need
                </p>
              </div>

              <div className="space-y-3">
                {treatments.map((treatment, index) => {
                  const Icon = treatment.icon;
                  const isSelected = watchedTreatment === treatment.id;
                  return (
                    <motion.button
                      key={treatment.id}
                      type="button"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setValue("treatment", treatment.id)}
                      className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left group ${
                        isSelected
                          ? "border-gold bg-gradient-to-r from-gold/10 to-gold/5 shadow-lg shadow-gold/10"
                          : "border-slate-200 bg-white hover:border-gold/50 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                            isSelected
                              ? "bg-gradient-to-br from-gold to-gold-dark text-white shadow-md"
                              : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                          }`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="flex-1 text-left">
                          <h5 className="font-semibold text-slate-800 text-lg">
                            {treatment.title}
                          </h5>
                          <p className="text-sm text-slate-500">
                            {treatment.description}
                          </p>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            isSelected
                              ? "border-gold bg-gold"
                              : "border-slate-300 group-hover:border-gold"
                          }`}
                        >
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring" }}
                            >
                              <CheckCircle2 className="w-5 h-5 text-white" />
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {errors.treatment && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg"
                >
                  {errors.treatment.message}
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && (
            <motion.div
              key="step2"
              custom={2}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-royal mb-2">
                  Choose Date & Time
                </h4>
                <p className="text-slate-500 text-sm">
                  Select your preferred appointment slot
                </p>
              </div>

              {/* Date Selection */}
              <div className="mb-8">
                <Label className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gold" />
                  Select Date
                </Label>
                <div className="flex justify-center">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full max-w-sm h-14 justify-start text-left font-normal text-base ${
                          errors.date ? "border-red-400 bg-red-50" : "border-slate-300"
                        }`}
                      >
                        <CalendarDays className="mr-3 h-5 w-5 text-gold" />
                        {watchedDate ? (
                          <span className="text-slate-800">
                            {format(watchedDate, "EEEE, MMMM d, yyyy")}
                          </span>
                        ) : (
                          <span className="text-slate-400">Click to select a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent 
                      className="w-auto p-0 shadow-xl border-slate-200" 
                      align="center"
                    >
                      <CalendarComponent
                        mode="single"
                        selected={watchedDate}
                        onSelect={(date: Date | undefined) =>
                          date && setValue("date", date)
                        }
                        disabled={(date: Date) =>
                          date < new Date(new Date().setHours(0, 0, 0, 0)) || date.getDay() === 0
                        }
                        initialFocus
                        className="rounded-xl"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                {errors.date && (
                  <p className="text-red-500 text-sm text-center mt-2">
                    {errors.date.message}
                  </p>
                )}
              </div>

              {/* Time Selection */}
              <div>
                <Label className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold" />
                  Select Time Slot
                </Label>
                
                {/* Morning Slots */}
                <div className="mb-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-medium">
                    Morning
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {morningSlots.map((slot) => {
                      const isSelected = watchedTime === slot;
                      return (
                        <motion.button
                          key={slot}
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setValue("time", slot)}
                          className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            isSelected
                              ? "bg-gradient-to-br from-royal to-royal-light text-white shadow-lg"
                              : "bg-white border border-slate-200 text-slate-700 hover:border-gold hover:bg-slate-50"
                          }`}
                        >
                          {slot}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Afternoon Slots */}
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-medium">
                    Afternoon
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {afternoonSlots.map((slot) => {
                      const isSelected = watchedTime === slot;
                      return (
                        <motion.button
                          key={slot}
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setValue("time", slot)}
                          className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            isSelected
                              ? "bg-gradient-to-br from-royal to-royal-light text-white shadow-lg"
                              : "bg-white border border-slate-200 text-slate-700 hover:border-gold hover:bg-slate-50"
                          }`}
                        >
                          {slot}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {errors.time && (
                  <p className="text-red-500 text-sm text-center mt-3">
                    {errors.time.message}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Contact Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              custom={3}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="text-center mb-6">
                <h4 className="text-xl font-semibold text-royal mb-2">
                  Your Details
                </h4>
                <p className="text-slate-500 text-sm">
                  Enter your contact information
                </p>
              </div>

              <div className="space-y-5 max-w-md mx-auto">
                {/* Name Input */}
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-gold" />
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="Enter your full name"
                    className={`h-12 text-base ${
                      errors.name
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-gold focus:ring-gold/20"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone Input */}
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gold" />
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 bg-slate-100 border border-r-0 border-slate-300 rounded-l-xl text-slate-600 text-base font-medium">
                      +91
                    </span>
                    <Input
                      id="phone"
                      {...register("phone")}
                      placeholder="10-digit mobile number"
                      className={`h-12 text-base rounded-l-none ${
                        errors.phone
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 focus:border-gold focus:ring-gold/20"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gold" />
                    Email <span className="text-slate-400">(Optional)</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="your.email@example.com"
                    className={`h-12 text-base ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                        : "border-slate-300 focus:border-gold focus:ring-gold/20"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Summary Card */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-4 border border-slate-200">
                  <h5 className="font-medium text-slate-800 text-sm mb-3">Appointment Summary</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Treatment:</span>
                      <span className="font-medium text-slate-800">{getTreatmentLabel(watchedTreatment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Date:</span>
                      <span className="font-medium text-slate-800">
                        {watchedDate && format(watchedDate, "MMM d, yyyy")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Time:</span>
                      <span className="font-medium text-slate-800">{watchedTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
          {step > 1 ? (
            <Button
              type="button"
              variant="ghost"
              onClick={prevStep}
              className="text-slate-600 hover:text-royal hover:bg-slate-100 px-6"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button
              type="button"
              onClick={nextStep}
              className="bg-royal hover:bg-royal-dark text-white rounded-full px-8 h-12 font-medium shadow-lg shadow-royal/20"
            >
              Continue
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white rounded-full px-8 h-12 font-medium shadow-lg shadow-gold/20"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Booking...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Confirm Booking
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

// Rename to avoid conflict
const CalendarComponent = Calendar;

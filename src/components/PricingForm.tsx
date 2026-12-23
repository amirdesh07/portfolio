"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";
import { useRouter, useSearchParams } from "next/navigation";

import { formatPrice, type Package } from "@/lib/packages";

function packageLabel(plan: Package) {
  return plan.name + " Plan (" + formatPrice(plan.price) + ")";
}

export function PricingForm({ plans }: { plans: Package[] }) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    organization: "",
    phone: "",
    city: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submittedPlan, setSubmittedPlan] = useState("");
  const router = useRouter();
  const requested = useSearchParams().get("plan");
  const selected = plans.find(plan => plan.id === requested) ?? plans.find(plan => plan.id === "standard");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setIsSending(true);

    try {
      const scriptURL = "https://script.google.com/macros/s/AKfycby7ARtSkEfAzlhSbzjFsMHeUl1r07MuiuomjTLfHWANGYd29Ch7rKM6egr3tDZtVB8cgw/exec";
      
      const payload = {
        "Timestamp": new Date().toLocaleString(),
        "Name": formState.name,
        "Email": formState.email,
        "Organization_Name": formState.organization,
        "Phone_Number": formState.phone,
        "City": formState.city,
        "Select_Package": packageLabel(selected)
      };


      // Using POST as required by your script's doPost function
      // Passing URLSearchParams directly allows the browser to set the correct Content-Type automatically
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(payload),
      });

      setIsSending(false);
      setSubmittedPlan(selected.name);
      setTimeout(() => setSubmittedPlan(""), 5000);
      
      setFormState({
        name: "",
        email: "",
        organization: "",
        phone: "",
        city: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setIsSending(false);
      // We can't catch the exact response status in no-cors, but we can assume success 
      // if the fetch doesn't throw a network error.
    }
  };

  return (
    <section id="registration" className="py-16 md:py-24 px-6 relative overflow-hidden border-t border-border/50">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-accent font-mono text-sm mb-4 block">Registration</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Complete your request</h2>
            <p className="text-muted text-lg">Fill in your details below and I&apos;ll get in touch with you to start your project.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <form 
            onSubmit={handleSubmit} 
            className="space-y-6 bg-card/30 p-6 md:p-10 rounded-3xl border border-border/50 shadow-2xl backdrop-blur-xl relative group overflow-hidden"
          >
            {/* Subtle inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-6 relative z-10">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="reg-name" className="text-sm font-medium text-muted/80 ml-1">Full Name</label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                  className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 placeholder:text-muted/30"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="reg-email" className="text-sm font-medium text-muted/80 ml-1">Email Address</label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                  className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 placeholder:text-muted/30"
                  placeholder="you@company.com"
                />
              </div>

              {/* Organization */}
              <div className="space-y-2">
                <label htmlFor="reg-org" className="text-sm font-medium text-muted/80 ml-1">Organization Name</label>
                <input
                  id="reg-org"
                  type="text"
                  required
                  value={formState.organization}
                  onChange={(e) => setFormState(s => ({ ...s, organization: e.target.value }))}
                  className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 placeholder:text-muted/30"
                  placeholder="Company or Brand name"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label htmlFor="reg-phone" className="text-sm font-medium text-muted/80 ml-1">Phone Number</label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => setFormState(s => ({ ...s, phone: e.target.value }))}
                  className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 placeholder:text-muted/30"
                  placeholder="+91"
                />
              </div>

              {/* City */}
              <div className="space-y-2">
                <label htmlFor="reg-city" className="text-sm font-medium text-muted/80 ml-1">City</label>
                <input
                  id="reg-city"
                  type="text"
                  required
                  value={formState.city}
                  onChange={(e) => setFormState(s => ({ ...s, city: e.target.value }))}
                  className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 placeholder:text-muted/30"
                  placeholder="e.g. Mumbai, Bangalore"
                />
              </div>

              {/* Package Selection */}
              <div className="space-y-2">
                <label htmlFor="reg-plan" className="text-sm font-medium text-muted/80 ml-1">Select Package</label>
                <div className="relative">
                  <select
                    id="reg-plan"
                    value={selected?.id ?? ""}
                    onChange={(e) => router.replace("/pricing?plan=" + e.target.value + "#registration", { scroll: false })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-background/50 border border-border/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/10 outline-none transition-all duration-300 appearance-none cursor-pointer text-foreground"
                  >
                    {plans.map(plan => (
                      <option key={plan.id} value={plan.id} className="bg-card">{packageLabel(plan)}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted/50">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isSending || !plans.length}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-4.5 rounded-2xl bg-accent text-background font-bold text-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-accent/20 mt-6 relative overflow-hidden group/btn"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSending ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  "Confirm Registration"
                )}
              </span>
            </motion.button>
          </form>
        </ScrollReveal>

        <AnimatePresence>
          {submittedPlan && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 p-6 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-500 text-center font-medium shadow-lg shadow-green-500/5 backdrop-blur-sm"
            >
              <div className="text-xl mb-1">Successful!</div>
              <p className="text-sm opacity-80 text-green-500/80">Thank you for choosing the {submittedPlan} plan. I&apos;ll contact you shortly!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import { defaults, formatPrice, loadPackages, type Package } from "@/lib/packages";
import { ScrollReveal } from "./ScrollReveal";
import { PricingForm } from "./PricingForm";
import Link from "next/link";

export function Pricing({ registration = false }) {
  const [plans, setPlans] = useState<Package[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadPackages().then(data => {
      if (active) setPlans(data ?? defaults);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, []);

  return (
    <>
    <section id="pricing" className="w-full py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <ScrollReveal>
          <div className="relative z-10 text-center mb-16">
            <span className="text-accent font-mono text-sm mb-4 block">Pricing Plans</span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 px-4">
              Simple, transparent <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted/50">pricing tiers.</span>
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Whether you need a quick landing page or a full-scale web application, I offer scalable solutions tailored to your project&apos;s needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative z-10 w-full grid md:grid-cols-3 gap-8">
          {!plans.length && (
            <p role="status" className="col-span-full text-center text-muted">
              {failed ? "Pricing unavailable. Please refresh to try again." : "Loading packages…"}
            </p>
          )}
          {plans.map((plan, index) => {
            const popular = plan.id === "standard";
            return (
              <ScrollReveal key={plan.id} delay={0.2 * (index + 1)}>
                <div className={`flex flex-col p-8 rounded-2xl border backdrop-blur-sm relative h-full break-words ${popular
                  ? "border-accent/30 bg-accent/5 shadow-xl shadow-accent/5 md:scale-105 z-10"
                  : "border-border bg-card/40"}`}>
                  {popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-background text-xs font-bold rounded-full">MOST POPULAR</div>}
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted mb-6 text-sm italic">“{plan.description}”</p>
                  <div className="text-4xl font-extrabold mb-2">{formatPrice(plan.price)}</div>
                  <p className="text-accent text-xs font-mono mb-8">Timeline: {plan.timeline}</p>
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, i) => {
                      const bonus = /^bonus:/i.test(feature);
                      return (
                        <li key={i} className={`flex items-center gap-3 text-sm [overflow-wrap:anywhere] ${bonus ? "text-accent font-bold" : popular ? "text-foreground" : "text-muted"}`}>
                          <span className="text-accent text-lg">{bonus ? "★" : "✓"}</span>{feature}
                        </li>
                      );
                    })}
                  </ul>
                  <Link href={`/pricing?plan=${plan.id}#registration`}
                    className={`w-full py-3 rounded-xl text-center transition-all mt-auto ${popular
                      ? "bg-accent text-background font-bold hover:bg-accent/90"
                      : "border border-border font-medium hover:border-accent/50 hover:bg-accent/5"}`}>
                    {plan.id === "premium" ? "Contact Me" : "Get Started"}
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
    {registration && (
      <Suspense>
        <PricingForm plans={plans} />
      </Suspense>
    )}
    </>
  );
}

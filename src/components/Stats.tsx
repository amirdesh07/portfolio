"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { db, fields, readCounts, type Counts } from "@/lib/stats";

export function Stats() {
  const [counts, setCounts] = useState<Counts | null>(
    db ? null : { ongoing: 0, completed: 0, clients: 0, years: 0 }
  );

  useEffect(() => {
    let active = true;
    if (db) readCounts().then(data => {
      if (active && data) setCounts(data);
    });
    return () => { active = false; };
  }, []);

  if (!counts) return null;
  return (
    <section className="py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
          {fields.map(([key, label], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-4 sm:p-6 text-center group hover:border-accent/30 transition-colors"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2 group-hover:text-accent transition-colors">
                {counts[key]}
              </div>
              <div className="text-[10px] sm:text-xs font-mono text-muted uppercase tracking-wider">
                {label}
              </div>
              {/* Subtle underline decoration */}
              <div className="w-6 h-0.5 bg-accent/20 rounded-full mt-4 mx-auto group-hover:w-12 group-hover:bg-accent transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

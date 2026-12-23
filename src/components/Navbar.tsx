"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#contact" },
  { label: "Admin", href: "/admin" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    // If it's an anchor link on the same page
    if (href.startsWith("/#") && (window.location.pathname === "/" || window.location.pathname === "")) {
      const targetId = href.replace("/", "");
      const target = document.querySelector(targetId);
      
      if (target) {
        e.preventDefault();
        setMobileOpen(false);
        
        // Coordination: Let the menu start closing, then scroll
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", href);
        }, 100);
      }
    } else {
      // For external or different page links, just close the menu
      setMobileOpen(false);
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto max-w-5xl px-3 sm:px-4 pt-4">
        <nav
          className={`flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 rounded-2xl border transition-all duration-500 ${
            scrolled
              ? "border-glass-border bg-glass-bg backdrop-blur-xl backdrop-saturate-[1.8] shadow-lg shadow-black/10"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="text-lg font-semibold tracking-tight text-foreground hover:text-accent transition-colors duration-300"
          >
            Amy
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="link-hover text-sm text-muted hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}

          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-muted hover:text-foreground transition-colors relative w-6 h-6"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <motion.span
              className="absolute left-0 w-6 h-px bg-current"
              animate={{
                top: mobileOpen ? "50%" : "30%",
                rotate: mobileOpen ? 45 : 0,
                translateY: mobileOpen ? "-50%" : 0,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-px bg-current"
              animate={{ opacity: mobileOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="absolute left-0 w-6 h-px bg-current"
              animate={{
                bottom: mobileOpen ? "50%" : "30%",
                rotate: mobileOpen ? -45 : 0,
                translateY: mobileOpen ? "50%" : 0,
              }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-2 rounded-2xl border border-glass-border bg-glass-bg backdrop-blur-xl backdrop-saturate-[1.8] overflow-hidden"
            >
              <div className="flex max-h-[calc(100dvh-7rem)] flex-col gap-4 overflow-y-auto p-6" data-lenis-prevent>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href)}
                      className="block text-muted hover:text-foreground transition-colors duration-300 py-2"
                    >
                      <span className="text-accent font-mono text-xs mr-3">
                        0{i + 1}.
                      </span>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function LuxuryNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeMenuOnResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", closeMenuOnResize);

    return () => window.removeEventListener("resize", closeMenuOnResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        animate={{
          backgroundColor: isScrolled
            ? "rgba(245, 241, 235, 0.72)"
            : "rgba(245, 241, 235, 0)",
          borderColor: isScrolled
            ? "rgba(120, 110, 100, 0.14)"
            : "rgba(120, 110, 100, 0)",
          boxShadow: isScrolled
            ? "0 18px 50px rgba(87, 73, 58, 0.08)"
            : "0 0 0 rgba(0, 0, 0, 0)",
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="border-b backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12">
          <a
            href="/"
            className="flex items-center gap-3 text-stone-900 transition-opacity duration-300 hover:opacity-70"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-400/30 bg-white/40 text-[10px] font-medium uppercase tracking-[0.3em] text-stone-700">
              SK
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.18em] text-stone-900">
                Kind Rituals
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-stone-500">
                Clinical Luxury
              </span>
            </div>
          </a>

          <div className="hidden items-center justify-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group relative text-[0.8rem] uppercase tracking-[0.28em] text-stone-700"
              >
                <span>{link.label}</span>
                <span className="absolute left-0 top-full mt-2 h-px w-full origin-center scale-x-0 bg-stone-700 transition-transform duration-300 group-hover:scale-x-100" />
              </motion.a>
            ))}
          </div>

          <div className="hidden items-center justify-end lg:flex">
            <motion.a
              href="#booking"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="rounded-full border border-stone-900 bg-stone-900 px-6 py-3 text-[0.72rem] uppercase tracking-[0.28em] text-stone-50 transition-colors duration-300 hover:bg-transparent hover:text-stone-900"
            >
              Book Ritual
            </motion.a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-400/25 bg-white/50 text-stone-900 backdrop-blur-md transition-colors duration-300 hover:bg-white/80 lg:hidden"
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${
                  isMobileMenuOpen ? "translate-y-1.75 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.75 h-px w-5 bg-current transition-opacity duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-3.5 h-px w-5 bg-current transition-transform duration-300 ${
                  isMobileMenuOpen ? "-translate-y-1.75 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-b border-stone-300/30 bg-[rgba(244,239,232,0.94)] px-5 pb-6 pt-2 backdrop-blur-2xl lg:hidden"
          >
            <div className="space-y-5">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.22,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block border-b border-stone-300/40 pb-4 text-sm uppercase tracking-[0.26em] text-stone-700"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#booking"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.24, delay: 0.2, ease: "easeOut" }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 flex items-center justify-center rounded-full bg-stone-900 px-6 py-3 text-[0.72rem] uppercase tracking-[0.28em] text-stone-50"
              >
                Book Ritual
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

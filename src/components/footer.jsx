import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";

const EMAIL = "arpitbhatia903@gmail.com";

/* ---------- Content (edit freely) ---------- */

// ids match the sections rendered in App.jsx
const NAVIGATE = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "my-work" },
  { label: "Experience", id: "experience" },
  { label: "Blogs", id: "insights" },
  { label: "More", id: "more" },
];

const ELSEWHERE = [
  { label: "GitHub", href: "https://github.com/bhatiaarpit" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bhatiaarpit/" },
  { label: "X", href: "https://x.com/arpit_bhatia_" },
  { label: "Email", href: `mailto:${EMAIL}` },
];

/* ---------- Small pieces ---------- */

const Reveal = ({ children, className }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ColumnTitle = ({ children }) => (
  <p className="text-[11px] uppercase tracking-[0.3em] text-[#78B79B]">{children}</p>
);

const linkClass =
  "group inline-flex items-center gap-1.5 text-[15px] text-[#E4F1E5]/70 transition-colors hover:text-[#BAF0BC]";

/* ---------- Footer ---------- */

const Footer = ({ onContactClick }) => {
  const reduce = useReducedMotion();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const behavior = reduce ? "auto" : "smooth";
  const scrollToTop = () => window.scrollTo({ top: 0, behavior });
  const scrollToSection = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
  };

  const ctaClass =
    "group inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#BAF0BC] to-[#78B79B] py-3 pl-6 pr-3 text-sm font-semibold text-[#1B2016] ring-1 ring-[#E4F1E5]/40 transition hover:brightness-110";
  const ctaInner = (
    <>
      Get in touch
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2016] text-[#BAF0BC] transition-transform duration-300 group-hover:-rotate-45">
        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
      </span>
    </>
  );

  return (
    <footer className="relative overflow-hidden border-t border-[#9C8760]/25 bg-graphite pl-0 text-[#E4F1E5] md:pl-[72px] lg:pl-[88px]">
      <div className="px-5 pb-10 pt-20 sm:px-8 md:px-10 md:pt-28">
        {/* Call to action */}
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#BAF0BC] sm:text-xs">
              <span className="h-px w-8 bg-[#BAF0BC]/70 sm:w-12" />
              Contact
            </p>
            <p className="hero-display mt-5 text-[clamp(2rem,6vw,5rem)] leading-[0.98] text-[#E4F1E5]">
              Have something in mind?
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            {onContactClick ? (
              <button type="button" onClick={onContactClick} className={ctaClass}>
                {ctaInner}
              </button>
            ) : (
              <a href={`mailto:${EMAIL}`} className={ctaClass}>
                {ctaInner}
              </a>
            )}
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm text-[#E4F1E5]/65 underline-offset-4 transition-colors hover:text-[#BAF0BC] hover:underline"
            >
              {EMAIL}
            </a>
          </div>
        </Reveal>

        {/* Columns */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-[#9C8760]/25 pt-10 md:mt-24 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 max-w-sm md:col-span-1">
            <p className="hero-display text-2xl text-[#E4F1E5]">Arpit Bhatia</p>
            <p className="mt-3 text-sm leading-relaxed text-[#E4F1E5]/60">
              Frontend engineer and designer in Bengaluru. Open to thoughtful product work.
            </p>
          </div>

          <nav aria-label="Footer">
            <ColumnTitle>Navigate</ColumnTitle>
            <ul className="mt-4 space-y-3">
              {NAVIGATE.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => scrollToSection(e, item.id)} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColumnTitle>Elsewhere</ColumnTitle>
            <ul className="mt-4 space-y-3">
              {ELSEWHERE.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className={linkClass}
                    >
                      {item.label}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-[#9C8760]/25 bg-graphite">
        <div className="flex items-center justify-between gap-4 px-5 py-5 text-xs text-[#E4F1E5]/45 sm:px-8 md:px-10">
          <p>&copy; {year} Arpit Bhatia</p>
          <p>Bengaluru, India</p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#78B79B]/50 bg-black/60 text-[#BAF0BC] backdrop-blur-md transition-all duration-300 hover:bg-[#BAF0BC] hover:text-[#1B2016] sm:bottom-6 sm:right-6 ${
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </footer>
  );
};

export default Footer;
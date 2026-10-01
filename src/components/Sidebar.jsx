import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Github,
  House,
  Linkedin,
  Mail,
  MoreHorizontal,
  Youtube,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

const EMAIL = "arpitbhatia903@gmail.com";

// `id` must match the <section id="..."> rendered in App.jsx
const navigation = [
  { label: "Home", id: "home", icon: House },
  { label: "About", id: "about", icon: BookOpen },
  { label: "Experience", id: "experience", icon: BookOpen },
  { label: "Projects", id: "my-work", icon: BriefcaseBusiness },
  { label: "Blogs", id: "insights", icon: BookOpen },
  { label: "More", id: "more", icon: MoreHorizontal },
];

const sectionIds = navigation.map((item) => item.id);

const socials = [
  { label: "GitHub", href: "https://github.com/bhatiaarpit", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bhatiaarpit/",
    icon: Linkedin,
  },
  { label: "X", href: "https://x.com/arpit_bhatia_", icon: ArrowUpRight },
  { label: "Email", href: `mailto:${EMAIL}`, icon: Mail },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
];

const pad = (n) => String(n).padStart(2, "0");

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scrollspy: returns the id of the section currently under a "reading line"
 * (35% down the viewport), plus a function to jump to a section.
 */
function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0]);
  const lockUntil = useRef(0); // ignore spy while a click-initiated smooth scroll is running

  const update = useCallback(() => {
    if (Date.now() < lockUntil.current) return;

    const line = window.innerHeight * 0.35;
    let current = ids[0];

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) current = id;
    }

    // At the very bottom, short last sections would never reach the line.
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = ids[ids.length - 1];

    setActiveId((prev) => {
      if (prev !== current) {
        window.history.replaceState(null, "", current === ids[0] ? window.location.pathname : `#${current}`);
      }
      return current;
    });
  }, [ids]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [update]);

  // Deep link: /#experience on first load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && ids.includes(hash)) {
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
    }
  }, [ids]);

  const scrollTo = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      setActiveId(id);
      lockUntil.current = Date.now() + (prefersReducedMotion() ? 50 : 900);
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", id === ids[0] ? window.location.pathname : `#${id}`);
      // Re-sync once the scroll has settled.
      setTimeout(update, 950);
    },
    [ids, update]
  );

  return { activeId, scrollTo };
}

const Sidebar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pendingTarget = useRef(null);
  const { activeId, scrollTo } = useScrollSpy(sectionIds);

  // Page scroll progress: a thin line under the mobile top bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const activeLabel = navigation.find((item) => item.id === activeId)?.label;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", isMenuOpen);
    document.body.classList.toggle("overflow-hidden", isMenuOpen);
    document.documentElement.style.overflow = isMenuOpen ? "hidden" : "";
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      document.body.classList.remove("overflow-hidden");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  // Scroll only after the menu has closed and body scrolling is restored.
  useEffect(() => {
    if (!isMenuOpen && pendingTarget.current) {
      const id = pendingTarget.current;
      pendingTarget.current = null;
      requestAnimationFrame(() => scrollTo(id));
    }
  }, [isMenuOpen, scrollTo]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleMobileNav = (event, id) => {
    event.preventDefault();
    pendingTarget.current = id;
    closeMenu();
  };

  const handleDesktopNav = (event, id) => {
    event.preventDefault();
    scrollTo(id);
  };

  return (
    <>
      {/* ---------- Mobile top bar ---------- */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-[72px] border-b border-[#9C8760]/20 bg-graphite/75 backdrop-blur-xl transition-opacity duration-300 md:hidden ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      >
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-[#BAF0BC]"
        />
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between px-4 md:hidden">
        <a
          href="#home"
          onClick={(e) => handleDesktopNav(e, "home")}
          aria-label="Arpit Bhatia, home"
          className="pointer-events-auto flex items-center"
        >
          <img src="/ab2.png" alt="Arpit Bhatia" className="h-9 w-auto grayscale" />
        </a>

        {/* Where you are on the page */}
        <div className="absolute left-1/2 -translate-x-1/2" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            {activeId !== "home" && (
              <motion.span
                key={activeId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#78B79B]"
              >
                {activeLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center text-[#E4F1E5] transition-colors active:text-[#BAF0BC]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="menu-icon-shine-gradient" x1="-24" y1="0" x2="-12" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                <stop offset="0.5" stopColor="#BAF0BC" stopOpacity="0.95" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                <animate attributeName="x1" values="-24;24;-24" dur="5s" repeatCount="indefinite" />
                <animate attributeName="x2" values="-12;36;-12" dur="5s" repeatCount="indefinite" />
              </linearGradient>
            </defs>
            <path
              d="M3 12h18M9 18h12M3 6h12"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="M3 12h18M9 18h12M3 6h12"
              stroke="url(#menu-icon-shine-gradient)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              pathLength="1"
            />
          </svg>
        </button>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="absolute inset-0 bg-black/75"
            />
            <motion.div
              className="relative flex h-full w-full flex-col overflow-y-auto bg-graphite px-6 pb-6 pt-[14px]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex h-11 items-center justify-between">
                <a href="#home" onClick={(e) => handleMobileNav(e, "home")} className="flex items-center">
                  <img src="/ab2.png" alt="Arpit Bhatia" className="h-9 w-auto grayscale" />
                </a>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center text-[#E4F1E5] transition-colors active:text-[#BAF0BC]"
                >
                  <X size={20} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <motion.nav
                className="mt-8 border-t border-[#9C8760]/25"
                aria-label="Mobile primary"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              >
                {navigation.map((item, i) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.div
                      key={item.label}
                      className="border-b border-[#9C8760]/25"
                      variants={{
                        hidden: { opacity: 0, x: 24 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleMobileNav(e, item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex items-center gap-4 py-3.5"
                      >
                        <span
                          className={`hero-display w-7 shrink-0 text-sm transition-colors ${
                            isActive ? "text-[#BAF0BC]" : "text-[#E4F1E5]/35"
                          }`}
                        >
                          {pad(i + 1)}
                        </span>
                        <span
                          className={`hero-display flex-1 text-[clamp(1.9rem,10vw,2.6rem)] leading-none transition-all duration-300 group-active:translate-x-1 ${
                            isActive ? "text-[#BAF0BC]" : "text-[#E4F1E5]/80"
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive ? (
                          <span className="mr-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BAF0BC]" />
                        ) : (
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.6}
                            className="shrink-0 text-[#E4F1E5]/30"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </motion.div>
                  );
                })}
              </motion.nav>

              <motion.div
                className="mt-auto pt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#78B79B]">Let&apos;s connect</p>
                <a href={`mailto:${EMAIL}`} className="mt-3 block break-all text-lg font-semibold text-[#E4F1E5]">
                  {EMAIL}
                </a>
                <div className="mt-5 flex items-center gap-3">
                  {socials
                    .filter((social) => social.label !== "Email")
                    .map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3F5A4F]/70 text-[#E4F1E5]/70 transition-colors active:border-[#BAF0BC] active:text-[#BAF0BC]"
                        >
                          <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                        </a>
                      );
                    })}
                </div>
                <div className="mt-7 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#E4F1E5]/40">
                  <span>Bengaluru, India</span>
                  <span>Build / Learn / Share</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Desktop sidebar (unchanged) ---------- */}
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[72px] flex-col border-r border-graphite-line bg-graphite md:flex lg:w-[88px]">
        <div className="flex h-[72px] items-center justify-center border-b border-graphite-line lg:h-[88px]">
          <a
            href="#home"
            onClick={(e) => handleDesktopNav(e, "home")}
            aria-label="Arpit Bhatia, home"
            title="Arpit Bhatia, home"
            className="flex items-center justify-center"
          >
            <img src="/ab2.png" alt="Arpit Bhatia" className="h-9 w-auto grayscale" />
          </a>
        </div>

        <nav className="flex flex-1 flex-col items-center px-1 pt-8 lg:px-2 lg:pt-10" aria-label="Primary">
          <div className="space-y-3 lg:space-y-4">
            {navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => handleDesktopNav(e, item.id)}
                  aria-label={item.label}
                  aria-current={isActive ? "true" : undefined}
                  title={item.label}
                  className={`group relative flex w-[60px] flex-col items-center justify-center gap-1 rounded-md py-2 transition-colors duration-300 hover:bg-graphite-raised hover:text-graphite-ink ${
                    isActive ? "bg-graphite-raised text-graphite-ink" : "text-graphite-faint"
                  }`}
                >
                  {isActive && <span className="absolute -left-4 h-5 w-px bg-cyan-400" />}
                  <item.icon size={19} strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-[8px] font-medium uppercase leading-none tracking-[0.08em]">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex flex-col items-center px-4 pb-8">
          <div className="mb-7 h-px w-8 bg-graphite-line" />
          <div className="space-y-4">
            {socials.map((social) => {
              const Icon = social.icon;
              const isExternal = social.href.startsWith("http");

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="group flex h-8 w-8 items-center justify-center rounded-md text-graphite-faint transition-colors duration-300 hover:bg-graphite-raised hover:text-graphite-ink"
                >
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
              );
            })}
          </div>
          <div className="mt-7 h-px w-8 bg-graphite-line" />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
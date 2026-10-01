import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Plus } from "lucide-react";
import projects from "../data/projects.json";

const pad = (n) => String(n).padStart(2, "0");
const shortTitle = (title) => title.split(/\s+-\s+/)[0];
const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

/* ---------- Shared bits ---------- */

const Pills = ({ tech = [] }) =>
  tech.length > 0 && (
    <ul className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <li key={item} className="rounded-full border border-[#3F5A4F] px-2.5 py-1 text-xs text-[#E4F1E5]/70">
          {item}
        </li>
      ))}
    </ul>
  );

const Actions = ({ project }) => {
  // Skip placeholder links, and a "demo" that just points at the repo
  const hasDemo = project.demo && project.demo !== "#" && project.demo !== project.code;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {hasDemo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#BAF0BC] to-[#78B79B] px-5 py-2.5 text-sm font-semibold text-[#1B2016] ring-1 ring-[#E4F1E5]/40 transition hover:brightness-110"
        >
          Live demo
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      )}
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#78B79B]/50 px-5 py-2.5 text-sm font-semibold text-[#E4F1E5] transition-colors hover:border-[#BAF0BC] hover:text-[#BAF0BC]"
        >
          <Github size={16} strokeWidth={1.8} aria-hidden="true" />
          Source code
        </a>
      )}
    </div>
  );
};

/* ---------- Section ---------- */

const ProjectsSection = () => {
  const reduce = useReducedMotion();
  // Desktop opens the first project; mobile starts collapsed
  const [active, setActive] = useState(() => (typeof window !== "undefined" && isDesktop() ? 0 : -1));

  const select = (i) => setActive((prev) => (prev === i && !isDesktop() ? -1 : i));
  const shownIndex = active === -1 ? 0 : active;
  const shown = projects[shownIndex];

  return (
    <section id="projects" aria-label="Projects">
      <div className="mb-5 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-[#78B79B]">
        <span>{projects.length} projects</span>
        <span className="hidden md:block">Hover a project to preview</span>
        <span className="md:hidden">Tap a project to open</span>
      </div>

      <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10 lg:gap-16">
        {/* All projects at once */}
        <ul className="border-t border-[#9C8760]/25">
          {projects.map((project, i) => {
            const open = i === active;
            return (
              <motion.li
                key={project.title}
                initial={{ opacity: 0, x: reduce ? 0 : -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
                className="relative border-b border-[#9C8760]/25"
              >
                {/* Active indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-0.5 origin-top bg-[#BAF0BC] transition-transform duration-300 ${
                    open ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => select(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
                  aria-expanded={open}
                  aria-controls={`project-detail-${i}`}
                  className="group flex w-full items-center gap-4 py-4 text-left md:py-[15px]"
                >
                  <span
                    className={`hero-display w-7 shrink-0 pl-3 text-sm transition-colors duration-300 ${
                      open ? "text-[#BAF0BC]" : "text-[#E4F1E5]/35 group-hover:text-[#BAF0BC]"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>

                  <span
                    className={`hero-display min-w-0 flex-1 truncate text-xl transition-all duration-300 sm:text-2xl md:text-[1.6rem] ${
                      open
                        ? "translate-x-2 text-[#E4F1E5]"
                        : "text-[#E4F1E5]/55 group-hover:translate-x-2 group-hover:text-[#E4F1E5]"
                    }`}
                  >
                    {shortTitle(project.title)}
                  </span>

                  <span className="hidden shrink-0 text-xs text-[#78B79B] lg:block">
                    {project.tech?.slice(0, 2).join(", ")}
                  </span>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`hidden shrink-0 transition-all duration-300 md:block ${
                      open ? "text-[#BAF0BC]" : "text-[#E4F1E5]/30 group-hover:text-[#E4F1E5]"
                    }`}
                  />
                  <Plus
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`mr-1 shrink-0 text-[#BAF0BC] transition-transform duration-300 md:hidden ${
                      open ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {/* Mobile: details open inline */}
                <div
                  id={`project-detail-${i}`}
                  aria-hidden={!open}
                  {...(open ? {} : { inert: "" })}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out md:hidden ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 pb-6 pl-3 pt-1">
                      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-black">
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      {shortTitle(project.title) !== project.title && (
                        <p className="text-xs uppercase tracking-[0.2em] text-[#9C8760]">{project.title}</p>
                      )}
                      <p className="text-sm leading-relaxed text-[#E4F1E5]/65">{project.description}</p>
                      <Pills tech={project.tech} />
                      <Actions project={project} />
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Desktop: live preview */}
        <aside
          aria-live="polite"
          className="hidden self-start overflow-hidden rounded-2xl border border-[#3F5A4F]/60 bg-graphite-raised md:sticky md:top-10 md:block"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-black">
            {projects.map((project, i) => (
              <img
                key={project.title}
                src={project.image}
                alt={i === shownIndex ? `${project.title} preview` : ""}
                aria-hidden={i !== shownIndex}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ease-out ${
                  i === shownIndex ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              />
            ))}
            <span className="hero-display absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs text-[#E4F1E5]">
              <span className="text-[#BAF0BC]">{pad(shownIndex + 1)}</span> / {pad(projects.length)}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shown.title}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 p-6 lg:p-7"
            >
              <h3 className="hero-display text-2xl leading-[1.05] text-[#E4F1E5] lg:text-3xl">{shown.title}</h3>
              <p className="text-sm leading-relaxed text-[#E4F1E5]/65">{shown.description}</p>
              <Pills tech={shown.tech} />
              <Actions project={shown} />
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </section>
  );
};

export default ProjectsSection;
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const GITHUB_USER = "bhatiaarpit";

/* ---------- Content (edit freely) ---------- */

const exploreCards = [
  {
    title: "Open source",
    description: "Forks and community work.",
    link: `https://github.com/${GITHUB_USER}?tab=repositories&type=fork`,
  },
  {
    title: "Experiments",
    description: "Small builds with new tools.",
    link: `https://github.com/${GITHUB_USER}?tab=repositories`,
  },
  {
    title: "Side projects",
    description: "Weekend and hackathon work.",
    link: `https://github.com/${GITHUB_USER}?tab=repositories`,
  },
];

/* ---------- Small pieces ---------- */

/* Live repo numbers from GitHub's public API. Renders nothing if the request fails. */
const useGithubStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("GitHub request failed"))))
      .then((repos) => {
        if (!Array.isArray(repos)) return;
        const capped = repos.length >= 100;
        setStats([
          { value: `${repos.length}${capped ? "+" : ""}`, label: "Public repos" },
          { value: String(repos.filter((repo) => repo.fork).length), label: "Forks" },
        ]);
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return stats;
};

/* A row that lights up around the cursor */
const ExploreRow = ({ card, index, reduce }) => {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-[#9C8760]/25"
    >
      <a
        href={card.link}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerMove}
        className="group relative flex items-center gap-4 overflow-hidden px-1 py-7 sm:gap-8 sm:py-9"
      >
        {/* Cursor glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(186,240,188,0.10), transparent 65%)",
          }}
        />

        <span className="hero-display relative w-8 shrink-0 text-sm text-[#E4F1E5]/35 transition-colors duration-300 group-hover:text-[#BAF0BC] sm:w-12 sm:text-base">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="relative min-w-0 flex-1">
          <span className="hero-display block text-3xl leading-[1.02] text-[#E4F1E5] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl md:text-5xl">
            {card.title}
          </span>
          <span className="mt-2 block text-sm text-[#E4F1E5]/60 transition-transform duration-300 group-hover:translate-x-2 sm:text-base">
            {card.description}
          </span>
        </span>

        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#78B79B]/50 text-[#BAF0BC] transition-all duration-300 group-hover:border-[#BAF0BC] group-hover:bg-[#BAF0BC] group-hover:text-[#1B2016] sm:h-14 sm:w-14">
          <ArrowUpRight
            size={20}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:rotate-45"
          />
          <span className="sr-only">Open {card.title} on GitHub</span>
        </span>
      </a>
    </motion.li>
  );
};

ExploreRow.propTypes = {
  card: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  reduce: PropTypes.bool,
};

/* ---------- More ---------- */

const ExploreMore = () => {
  const reduce = useReducedMotion();
  const stats = useGithubStats();

  return (
    <div className="bg-graphite px-5 py-20 text-[#E4F1E5] sm:px-8 md:px-10 md:py-28">
      <div className="max-w-6xl">
        <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#BAF0BC] sm:text-xs">
          <span className="h-px w-8 bg-[#BAF0BC]/70 sm:w-12" />
          More
        </p>
        <h2 className="hero-display mt-5 text-[clamp(2rem,6.5vw,5.5rem)] leading-[0.98] text-[#E4F1E5]">
          Other work
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E4F1E5]/65 sm:text-lg">
          Experiments and repositories beyond the main case studies.
        </p>

        {stats && (
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-8 flex gap-10"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="hero-display text-4xl text-[#E4F1E5] sm:text-5xl">{stat.value}</dd>
                <dt className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[#78B79B]">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        )}

        <ul className="mt-12 border-t border-[#9C8760]/25 md:mt-16">
          {exploreCards.map((card, i) => (
            <ExploreRow key={card.title} card={card} index={i} reduce={reduce} />
          ))}
        </ul>

        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#BAF0BC] to-[#78B79B] py-3 pl-6 pr-3 text-sm font-semibold text-[#1B2016] ring-1 ring-[#E4F1E5]/40 transition hover:brightness-110"
        >
          <Github size={17} strokeWidth={1.9} aria-hidden="true" />
          See everything on GitHub
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2016] text-[#BAF0BC] transition-transform duration-300 group-hover:-rotate-45">
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  );
};

export default ExploreMore;
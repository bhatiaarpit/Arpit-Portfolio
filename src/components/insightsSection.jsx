import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import vibeCodingImage from "../assets/Vibe-coding.webp";
import mcpExternalToolImage from "../assets/MCP external tool.webp";
import devfest2026Image from "../assets/devfest 2026.jpg";

/* ---------- Content (edit freely) ---------- */

const insights = [
  {
    title: "Vibe Coding Is Easy. Understanding the System Is the Real Skill!",
    description: "Why AI can increase the speed of writing code, but understanding the architecture, flows, and impact of changes is what increases the speed of building.",
    tags: ["AI", "Vibe Coding", "Software Engineering"],
    link: "https://medium.com/@focuscrafter/vibe-coding-is-easy-understanding-the-system-is-the-real-skill-eff393d3f1d4",
    date: "September 2026",
    image: vibeCodingImage,
  },
  {
    title: "How Does MCP Actually Let an AI Model Use External Tools?",
    description: "A practical e-commerce walkthrough of how AI agents use MCP to discover tools, call external systems, receive results, and complete user actions.",
    tags: ["MCP", "AI Agents", "Tool Integration"],
    link: "https://medium.com/@focuscrafter/how-does-mcp-actually-let-an-ai-model-use-external-tools-b31923cfe29d",
    date: "September 2026",
    image: mcpExternalToolImage,
  },
  {
    title: "DevFest Lucknow 2026: Where Builders Meet",
    description: "A community reflection on DevFest Lucknow 2026, builder collaborations, GDG Lucknow, and the projects showcased at the Agentic Premier League.",
    tags: ["Community", "GDG Lucknow", "AI"],
    link: "https://www.linkedin.com/posts/bhatiaarpit_devfestlucknow2026-gdglucknow-wherebuildersmeet-ugcPost-7533617300512538625-07Bj",
    date: "2026",
    image: devfest2026Image,
  },
];

/* ---------- Row ---------- */

const PostRow = ({ post, index, reduce }) => {
  const published = post.link && post.link !== "#";
  const external = /^https?:/.test(post.link || "");

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  const content = (
    <>
      {published && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--x, 50%) var(--y, 50%), rgba(186,240,188,0.09), transparent 65%)",
          }}
        />
      )}

      <p className="relative text-sm text-[#78B79B]">{post.date}</p>

      {post.image && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#3F5A4F]/70 bg-[#1B2016] md:aspect-[16/11]">
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="relative min-w-0">
        <h3
          className={`hero-display text-2xl leading-[1.05] text-[#E4F1E5] transition-transform duration-300 sm:text-3xl ${
            published ? "group-hover:translate-x-2" : ""
          }`}
        >
          {post.title}
        </h3>
        <p
          className={`mt-3 max-w-2xl text-[15px] leading-relaxed text-[#E4F1E5]/65 transition-transform duration-300 sm:text-base ${
            published ? "group-hover:translate-x-2" : ""
          }`}
        >
          {post.description}
        </p>
        {post.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-[#3F5A4F] px-2.5 py-1 text-xs text-[#E4F1E5]/70">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative flex items-center md:justify-end">
        {published ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#78B79B]/50 text-[#BAF0BC] transition-all duration-300 group-hover:border-[#BAF0BC] group-hover:bg-[#BAF0BC] group-hover:text-[#1B2016] sm:h-12 sm:w-12">
            <ArrowUpRight
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="sr-only">Read {post.title}</span>
          </span>
        ) : (
          <span className="border border-[#9C8760]/40 px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-[#9C8760]">
            Coming soon
          </span>
        )}
      </div>
    </>
  );

  const rowClass =
    "group relative grid gap-4 overflow-hidden px-1 py-8 md:grid-cols-[150px_220px_minmax(0,1fr)_auto] md:items-start md:gap-6 md:py-10";

  return (
    <motion.li
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-[#9C8760]/25"
    >
      {published ? (
        <a
          href={post.link}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onPointerMove={handlePointerMove}
          className={rowClass}
        >
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </motion.li>
  );
};

/* ---------- Insights ---------- */

const InsightsSection = () => {
  const reduce = useReducedMotion();

  return (
    <div className="bg-graphite px-5 py-20 text-[#E4F1E5] sm:px-8 md:px-10 md:py-28">
      <div className="max-w-6xl">
        <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#BAF0BC] sm:text-xs">
          <span className="h-px w-8 bg-[#BAF0BC]/70 sm:w-12" />
          Writing
        </p>
        <h2 className="hero-display mt-5 text-[clamp(2rem,6.5vw,5.5rem)] leading-[0.98] text-[#E4F1E5]">
          Insights
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E4F1E5]/65 sm:text-lg">
          Short notes on products I&apos;ve built.
        </p>

        <div className="mt-12 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-[#78B79B] md:mt-16">
          <span>{insights.length} posts</span>
        </div>

        <ul className="mt-5 border-t border-[#9C8760]/25">
          {insights.map((post, i) => (
            <PostRow key={post.title} post={post} index={i} reduce={reduce} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InsightsSection;
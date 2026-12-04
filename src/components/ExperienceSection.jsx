import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Gem, Maximize2, X } from "lucide-react";

/* ---------- Date helpers (start / end are "YYYY-MM", end: null = current) ---------- */

const parseMonth = (value) => {
  if (!value) return null;
  const [year, month] = value.split("-").map(Number);
  return year && month ? new Date(year, month - 1, 1) : null;
};

const formatMonth = (date) => date.toLocaleDateString("en-US", { month: "short", year: "numeric" });

const getPeriod = ({ start, end }) => {
  const from = parseMonth(start);
  const current = !end;
  const to = current ? new Date() : parseMonth(end);
  return {
    start: from,
    end: to,
    current,
    label: from && to ? `${formatMonth(from)} - ${current ? "Present" : formatMonth(to)}` : "",
  };
};

const formatDuration = ({ start, end }) => {
  if (!start || !end) return null;
  const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  if (months < 1) return null;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : null, m ? `${m} mo${m > 1 ? "s" : ""}` : null]
    .filter(Boolean)
    .join(" ");
};

const pad = (n) => String(n).padStart(2, "0");

const KIND = {
  client: { chip: "Client work", shipped: "Shipped for clients" },
  product: { chip: "Product work", shipped: "Shipped in the product" },
};

/* ---------- Image viewer (carousel) ---------- */

const Lightbox = ({ items, index, onChange, onClose, reduce }) => {
  const [direction, setDirection] = useState(0);
  const [broken, setBroken] = useState({});
  const closeRef = useRef(null);
  const total = items.length;
  const item = items[index];

  const go = useCallback(
    (step) => {
      setDirection(step);
      onChange((index + step + total) % total);
    },
    [index, total, onChange]
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (total > 1 && event.key === "ArrowRight") go(1);
      if (total > 1 && event.key === "ArrowLeft") go(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [go, onClose, total]);

  const slide = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d * -60 }),
  };

  const navButton =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#78B79B]/50 bg-black/60 text-[#BAF0BC] backdrop-blur-md transition-colors hover:border-[#BAF0BC] hover:bg-[#BAF0BC] hover:text-[#1B2016]";

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} images`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="hero-display text-sm text-[#78B79B]">
          {pad(index + 1)} / {pad(total)}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3F5A4F]/70 text-[#E4F1E5] transition-colors hover:border-[#BAF0BC] hover:text-[#BAF0BC]"
        >
          <X size={20} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 sm:px-20"
        onClick={(event) => event.target === event.currentTarget && onClose()}
      >
        {total > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${navButton} left-2 sm:left-5`}>
            <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}

        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={item.src}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="flex max-h-full max-w-full items-center justify-center"
          >
            {broken[item.src] ? (
              <div className="hero-display flex h-[40svh] w-[min(80vw,640px)] items-center justify-center rounded-xl bg-[#3F5A4F]/20 text-7xl text-[#BAF0BC]/30">
                {item.title?.[0]}
              </div>
            ) : (
              <img
                src={item.src}
                alt={item.title}
                draggable={false}
                onError={() => setBroken((prev) => ({ ...prev, [item.src]: true }))}
                className="max-h-[62svh] max-w-full rounded-xl object-contain sm:max-h-[70svh]"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${navButton} right-2 sm:right-5`}>
            <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 pb-6 pt-4 text-center">
        <div>
          <p className="text-base font-semibold text-[#E4F1E5]">{item.title}</p>
          {item.caption && <p className="mt-1 text-sm text-[#E4F1E5]/60">{item.caption}</p>}
        </div>
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#BAF0BC] to-[#78B79B] px-4 py-2 text-sm font-semibold text-[#1B2016] ring-1 ring-[#E4F1E5]/40 transition hover:brightness-110"
          >
            Visit site
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.div>,
    document.body
  );
};

Lightbox.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      title: PropTypes.string,
      caption: PropTypes.string,
      link: PropTypes.string,
    })
  ).isRequired,
  index: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  reduce: PropTypes.bool,
};

/* ---------- Small picture strip that opens the viewer ---------- */

const VISIBLE = 6;

const Thumb = ({ item, overflow, onOpen }) => {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={overflow ? `Open images, ${overflow} more` : `Open ${item.title}`}
      className="group relative block h-16 w-[116px] shrink-0 overflow-hidden rounded-lg border border-[#3F5A4F]/60 bg-white/5 transition-colors hover:border-[#BAF0BC]/60 sm:h-[70px] sm:w-[135px]"
    >
      {item.src && !failed ? (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="hero-display flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3F5A4F]/30 to-transparent text-2xl text-[#BAF0BC]/40">
          {item.title?.[0]}
        </span>
      )}

      {overflow > 0 ? (
        // "+N" only on desktop; on mobile every image is reachable by scrolling
        <span className="absolute inset-0 hidden items-center justify-center bg-black/65 text-sm font-semibold text-[#E4F1E5] sm:flex">
          +{overflow}
        </span>
      ) : (
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/45 group-hover:opacity-100">
          <Maximize2 size={18} strokeWidth={1.8} className="text-[#E4F1E5]" aria-hidden="true" />
        </span>
      )}
    </button>
  );
};

Thumb.propTypes = {
  item: PropTypes.shape({
    src: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
  overflow: PropTypes.number,
  onOpen: PropTypes.func.isRequired,
};

/*
  Mobile: one swipeable row with every image (snaps into place).
  sm and up: wrapped thumbnails, first VISIBLE shown, "+N" on the last one.
*/
const MediaStrip = ({ media, label, reduce }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const total = media.length;
  const single = total === 1 && media[0].caption;

  return (
    <div className="mt-7">
      {label && <p className="text-[11px] uppercase tracking-[0.25em] text-[#78B79B]">{label}</p>}

      <ul className="hide-scrollbar mt-3 flex snap-x snap-mandatory items-center gap-2.5 overflow-x-auto pb-2 sm:snap-none sm:flex-wrap sm:overflow-visible sm:pb-0">
        {media.map((item, i) => (
          <li
            key={item.src}
            className={`shrink-0 snap-start ${i >= VISIBLE ? "sm:hidden" : ""} ${
              single ? "flex items-center gap-3" : ""
            }`}
          >
            <Thumb
              item={item}
              overflow={i === VISIBLE - 1 && total > VISIBLE ? total - VISIBLE : 0}
              onOpen={() => setOpenIndex(i)}
            />
            {single && <span className="text-sm font-semibold text-[#E4F1E5]">{item.caption}</span>}
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={media}
            index={openIndex}
            onChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
            reduce={reduce}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

MediaStrip.propTypes = {
  media: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string,
      title: PropTypes.string,
      caption: PropTypes.string,
    })
  ).isRequired,
  label: PropTypes.string,
  reduce: PropTypes.bool,
};

/* ---------- Skills: every skill as a pill ---------- */

const Skills = ({ skills }) => (
  <div className="mt-5 flex flex-wrap items-center gap-1.5">
    <Gem size={15} strokeWidth={1.7} className="mr-1 text-[#BAF0BC]" aria-hidden="true" />
    <span className="sr-only">Skills</span>
    {skills.map((skill) => (
      <span key={skill} className="rounded-full border border-[#3F5A4F] px-2.5 py-0.5 text-xs text-[#E4F1E5]/75">
        {skill}
      </span>
    ))}
  </div>
);

Skills.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
};

/* ---------- One milestone ---------- */

const Entry = ({ item, info, index, total, reduce }) => {
  const ref = useRef(null);
  // "reached" once the entry's top passes ~55% down the viewport
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const duration = formatDuration(info);
  const kind = KIND[item.kind];
  const full = item.highlights?.length > 0;

  const fadeUp = {
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <li ref={ref} className={`relative pl-12 last:pb-0 md:pl-16 ${full ? "pb-16 md:pb-24" : "pb-10 md:pb-12"}`}>
      {/* Node */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border bg-graphite transition-all duration-500 ${
          reached ? "border-[#BAF0BC]/70 shadow-[0_0_22px_rgba(186,240,188,0.3)]" : "border-[#3F5A4F]"
        }`}
      >
        {info.current && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#BAF0BC]/30 motion-reduce:animate-none" />
        )}
        <span
          className={`h-2 w-2 rounded-full transition-colors duration-500 ${reached ? "bg-[#BAF0BC]" : "bg-[#3F5A4F]"}`}
        />
      </span>

      <motion.div {...fadeUp}>
        <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="hero-display text-sm text-[#78B79B]">
            {pad(index + 1)} / {pad(total)}
          </span>
          {info.current && (
            <span className="rounded-full border border-[#BAF0BC]/40 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#BAF0BC]">
              Now
            </span>
          )}
          <span className="text-sm text-[#E4F1E5]/55">
            {info.label}
            {duration && <span className="text-[#78B79B]">{`  ·  ${duration}`}</span>}
          </span>
        </div>

        <h3
          className={`hero-display mt-3 leading-[1.02] text-[#E4F1E5] ${
            full ? "text-[clamp(1.9rem,6vw,3.5rem)]" : "text-[clamp(1.4rem,4vw,2rem)]"
          }`}
        >
          {item.role}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-base font-semibold text-[#BAF0BC] sm:text-lg">{item.company}</span>
          {item.client && (
            <>
              <span className="text-[#E4F1E5]/55">|</span>
              <span className="text-sm font-medium text-[#E4F1E5]/80">{item.client}</span>
            </>
          )}
          {kind && (
            <span className="border border-[#9C8760]/40 px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-[#9C8760]">
              {kind.chip}
            </span>
          )}
          {item.type && (
            <span className="border border-[#3F5A4F] px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-[#E4F1E5]/55">
              {item.type}
            </span>
          )}
          {item.location && (
            <span className="text-sm text-[#E4F1E5]/55">
              {item.location}
            </span>
          )}
        </div>

        {item.summary && (
          <p
            className={`mt-4 max-w-2xl leading-relaxed ${
              full ? "text-base text-[#E4F1E5]/70 sm:text-lg" : "text-[15px] text-[#E4F1E5]/60"
            }`}
          >
            {item.summary}
          </p>
        )}
      </motion.div>

      {item.highlights?.length > 0 && (
        <ul className="mt-6 max-w-3xl space-y-3.5">
          {item.highlights.map((line, i) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, x: reduce ? 0 : -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-start gap-4 text-[15px] leading-relaxed text-[#E4F1E5]/80 sm:text-base"
            >
              <span className="mt-[0.8em] h-px w-5 shrink-0 bg-[#BAF0BC]/50 transition-all duration-300 group-hover:w-8 group-hover:bg-[#BAF0BC]" />
              {line}
            </motion.li>
          ))}
        </ul>
      )}

      {item.media?.length > 0 && <MediaStrip media={item.media} label={kind?.shipped} reduce={reduce} />}
      {item.skills?.length > 0 && <Skills skills={item.skills} />}
    </li>
  );
};

Entry.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    role: PropTypes.string,
    company: PropTypes.string,
    client: PropTypes.string,
    kind: PropTypes.string,
    type: PropTypes.string,
    summary: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string),
    media: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string,
        title: PropTypes.string,
        caption: PropTypes.string,
      })
    ),
    skills: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  info: PropTypes.shape({
    current: PropTypes.bool,
    label: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  reduce: PropTypes.bool,
};

/* ---------- Timeline ---------- */

const ExperienceSection = ({ experiences = [] }) => {
  const reduce = useReducedMotion();
  const listRef = useRef(null);

  // Newest first, whatever order the JSON is in
  const items = useMemo(
    () =>
      experiences
        .map((item) => ({ item, info: getPeriod(item) }))
        .sort((a, b) => (b.info.start?.getTime() || 0) - (a.info.start?.getTime() || 0)),
    [experiences]
  );

  // The spine fills as you scroll down the list
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div>
      <div ref={listRef} className="relative mt-12 md:mt-16">
        <div aria-hidden="true" className="absolute bottom-2 left-[13px] top-2 w-px bg-[#3F5A4F]/50">
          <motion.div
            style={{ scaleY: reduce ? 1 : fill }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#BAF0BC] to-[#78B79B]"
          />
        </div>

        <ol>
          {items.map(({ item, info }, index) => (
            <Entry key={item.id} item={item} info={info} index={index} total={items.length} reduce={reduce} />
          ))}
        </ol>
      </div>
    </div>
  );
};

ExperienceSection.propTypes = {
  experiences: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      start: PropTypes.string,
      end: PropTypes.string,
      role: PropTypes.string,
      company: PropTypes.string,
      kind: PropTypes.string,
    })
  ),
};

export default ExperienceSection;
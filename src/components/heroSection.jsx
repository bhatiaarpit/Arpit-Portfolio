import PropTypes from "prop-types";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Camera,
  Cpu,
  PenLine,
  Radio,
} from "lucide-react";
import growthVideo from "../assets/gowthm.mp4";

const EMAIL = "arpitbhatia903@gmail.com";

const C = {
  forest: "#1B2016",
  moss: "#3F5A4F",
  mint: "#78B79B",
  lime: "#BAF0BC",
  mist: "#E4F1E5",
};

const CURRENTLY = [
  {
    icon: BriefcaseBusiness,
    title: "Working at EbizON Digital",
  },
  {
    icon: Radio,
    title: "Sharing content on X",
  },
  {
    icon: PenLine,
    title: "Writing blogs",
  },
  {
    icon: Camera,
    title: "Clicking pictures",
  },
  {
    icon: Cpu,
    title: "Building with AI",
  },
];

const NAME_WORDS = ["Arpit", "Bhatia"];

const ContactTrigger = ({
  onContactClick,
  className,
  children,
  ...rest
}) =>
  onContactClick ? (
    <button
      type="button"
      onClick={onContactClick}
      className={className}
      {...rest}
    >
      {children}
    </button>
  ) : (
    <a href={`mailto:${EMAIL}`} className={className} {...rest}>
      {children}
    </a>
  );

ContactTrigger.propTypes = {
  onContactClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

const LocalTime = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);

    return () => clearInterval(id);
  }, []);

  return now.toLocaleTimeString("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  });
};

const HeroSection = ({ onContactClick }) => {
  const reduce = useReducedMotion();

  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const [active, setActive] = useState(0);

  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);

  const lx = useSpring(lightX, {
    stiffness: 220,
    damping: 30,
    mass: 0.6,
  });

  const ly = useSpring(lightY, {
    stiffness: 220,
    damping: 30,
    mass: 0.6,
  });

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const sx = useSpring(px, {
    stiffness: 80,
    damping: 20,
  });

  const sy = useSpring(py, {
    stiffness: 80,
    damping: 20,
  });

  const videoX = useTransform(sx, (value) => value * -18);
  const videoY = useTransform(sy, (value) => value * -11);

  const spotlight = useMotionTemplate`
    radial-gradient(
      circle 460px at ${lx}px ${ly}px,
      rgba(186,240,188,0.05) 0%,
      rgba(8,9,11,0.1) 45%,
      rgba(8,9,11,0.4) 100%
    )
  `;

  const restLight = useCallback(() => {
    const rect = sectionRef.current?.getBoundingClientRect();

    if (!rect) return;

    lightX.set(rect.width * 0.5);
    lightY.set(rect.height * 0.4);
  }, [lightX, lightY]);

  useEffect(() => {
    restLight();
  }, [restLight]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (reduce) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reduce]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((value) => (value + 1) % CURRENTLY.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handlePointerMove = (event) => {
    const rect = sectionRef.current?.getBoundingClientRect();

    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    lightX.set(x);
    lightY.set(y);

    if (!reduce) {
      px.set(x / rect.width - 0.5);
      py.set(y / rect.height - 0.5);
    }
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
    restLight();
  };

  const scrollToWork = (event) => {
    event.preventDefault();

    document.getElementById("my-work")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const letterHidden = {
    y: reduce ? 0 : "105%",
    opacity: reduce ? 1 : 0,
  };

  const fadeUp = (delay) => ({
    initial: {
      opacity: 0,
      y: 14,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      delay,
      duration: 0.6,
    },
  });

  const current = CURRENTLY[active];
  const CurrentIcon = current.icon;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate min-h-[100svh] overflow-hidden bg-graphite"
    >
      <motion.div
        style={{
          x: videoX,
          y: videoY,
        }}
        className="absolute -inset-[3%] -z-30"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-center opacity-50"
          src={growthVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </motion.div>

      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,rgba(16,16,16,0.55)_0%,rgba(16,16,16,0.15)_55%,transparent_80%)]" />

      <div className="absolute inset-x-0 bottom-0 -z-20 h-[40%] bg-gradient-to-t from-graphite via-graphite/60 to-transparent" />

      <motion.div
        style={{
          background: spotlight,
        }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div className="hero-scan pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <div className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-6 pt-6 sm:pl-0 sm:pr-8 md:pl-12 md:pr-[10rem] md:pb-8 md:pt-8">
        <div className="mx-auto flex w-full max-w-[1240px] items-start justify-end">
          <motion.div
            {...fadeUp(0.05)}
            className="hero-legible hidden text-right md:block"
          >
            <p className="text-sm leading-tight text-[#E4F1E5]/80 sm:text-base">
              Based in
            </p>

            <p className="text-sm font-semibold leading-tight text-[#E4F1E5] sm:text-base">
              Delhi, India
            </p>

            <p className="mt-1 text-xs tabular-nums text-[#E4F1E5]/55 sm:text-sm">
              Local time <LocalTime />
            </p>
          </motion.div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-center py-8 text-center">
          <motion.div
            {...fadeUp(0.15)}
            className="absolute left-[6%] top-1/2 hidden w-40 -translate-y-1/2 text-left lg:block xl:left-[10%]"
          >
            <div className="mb-5 h-px w-full bg-white/25" />

            <p className="hero-legible font-mono text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-[#E4F1E5]/85">
              UI Developer
              <br />
              &amp; Full Stack
            </p>

            <div className="mt-4 flex gap-1.5">
              <span className="h-0.5 w-6 bg-[#BAF0BC]" />
              <span className="h-0.5 w-3 bg-[#BAF0BC]/50" />
            </div>
          </motion.div>

          <motion.div
            drag={!reduce}
            dragMomentum={false}
            dragElastic={0.12}
            whileDrag={{
              scale: 1.03,
              cursor: "grabbing",
            }}
            className="absolute right-[6%] top-1/2 hidden -translate-y-1/2 cursor-grab select-none items-center gap-3 text-left lg:flex xl:right-[10%]"
          >
            <span className="relative h-14 w-px bg-white/30">
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#BAF0BC]" />
            </span>

            <div className="min-w-[190px]">
              <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#78B79B]">
                <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-[#BAF0BC]" />
                Currently
              </p>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{
                    opacity: 0,
                    y: reduce ? 0 : 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: reduce ? 0 : -10,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className="flex items-center gap-2.5"
                >
                  <CurrentIcon
                    size={17}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#BAF0BC]"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-semibold leading-snug text-[#E4F1E5] sm:text-base">
                    {current.title}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            {...fadeUp(0.1)}
            className="hero-legible mb-5 font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#78B79B] sm:text-[11px] md:mb-7 md:text-xs"
          >
            Welcome to Arpit's portfolio
          </motion.p>

          <h1
            aria-label="Arpit Bhatia"
            className="hero-display text-[clamp(3.7rem,19vw,6.5rem)] leading-[0.9] text-[#E4F1E5] sm:text-[clamp(4.5rem,13vw,8rem)] md:text-[clamp(4rem,min(9.5vw,16vh),11rem)]"
          >
            <motion.span
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.04,
                    delayChildren: 0.15,
                  },
                },
              }}
              className="flex flex-col items-center whitespace-nowrap"
            >
              {NAME_WORDS.map((word) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className="inline-flex overflow-hidden py-[0.04em]"
                >
                  {word.split("").map((letter, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      className="inline-block cursor-default"
                      variants={{
                        hidden: letterHidden,
                        visible: {
                          y: 0,
                          opacity: 1,
                          transition: {
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }}
                      whileHover={{
                        color: C.lime,
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.span>
          </h1>

          <motion.div
            {...fadeUp(0.72)}
            className="mt-5 flex flex-col items-center md:hidden"
          >
            <div className="flex items-center gap-2 text-xs text-[#E4F1E5]/60">
              <span>Based in</span>

              <span className="font-semibold text-[#E4F1E5]/90">
                Delhi, India
              </span>
            </div>

            <div className="mt-1 text-[10px] tabular-nums text-[#E4F1E5]/45">
              Local time <LocalTime />
            </div>
          </motion.div>

          <motion.p
            {...fadeUp(0.8)}
            className="hero-legible mt-5 max-w-[34rem] text-sm leading-relaxed text-[#E4F1E5]/80 sm:text-base md:mt-6 md:text-lg"
          >
            Building AI-powered agentic systems and intelligent workflows
            across modern web and AI-tool integrations.
          </motion.p>

          <motion.p
            {...fadeUp(0.9)}
            className="hero-legible mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#BAF0BC]/80 lg:hidden"
          >
            UI Developer &amp; Full Stack
          </motion.p>

          <motion.div
            {...fadeUp(1)}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row md:mt-9"
          >
            {/* Secondary CTA first on mobile */}
            <ContactTrigger
              onContactClick={onContactClick}
              aria-label="Open for collabs, get in touch"
              className="group flex h-[56px] w-full max-w-[220px] items-center rounded-full border border-[#3F5A4F] bg-black/45 px-2 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#78B79B] sm:max-w-[220px]"
            >
              <img
                src="/ab2.png"
                alt=""
                className="h-10 w-10 shrink-0 rounded-full border border-[#3F5A4F] bg-graphite object-contain p-1.5 grayscale"
              />

              <span className="flex-1 text-center text-sm font-semibold text-[#E4F1E5]">
                Open for collabs
              </span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#BAF0BC] text-[#1B2016] transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </ContactTrigger>

            {/* Primary CTA */}
            <a
              href="#my-work"
              onClick={scrollToWork}
              className="group flex h-[56px] w-full max-w-[220px] items-center justify-center gap-3 rounded-full bg-gradient-to-b from-[#BAF0BC] to-[#78B79B] px-6 text-sm font-semibold text-[#1B2016] ring-1 ring-[#E4F1E5]/30 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:max-w-[220px]"
            >
              <span>See my work</span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2016]/10 transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </span>
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(1.1)}
            className="mt-7 w-full max-w-[340px] lg:hidden"
          >
            <div className="flex h-12 items-center overflow-hidden rounded-xl border border-white/10 bg-transparent px-3">
              <div className="flex shrink-0 items-center gap-2 pr-4">
                <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-[#BAF0BC]" />

                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#78B79B]">
                  Currently
                </span>
              </div>

              <div className="relative flex min-w-0 flex-1 overflow-hidden">
                <motion.div
                  className="flex w-max items-center"
                  animate={
                    reduce
                      ? {}
                      : {
                          x: ["0%", "-50%"],
                        }
                  }
                  transition={{
                    duration: 18,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  {[...CURRENTLY, ...CURRENTLY].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={`${item.title}-${index}`}
                        className="flex shrink-0 items-center gap-2 pr-10 text-sm font-semibold text-[#E4F1E5]"
                      >
                        <Icon
                          size={15}
                          strokeWidth={1.7}
                          className="text-[#BAF0BC]"
                          aria-hidden="true"
                        />

                        <span>{item.title}</span>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

HeroSection.propTypes = {
  onContactClick: PropTypes.func,
};

export default HeroSection;
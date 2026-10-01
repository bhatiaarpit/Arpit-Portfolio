import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import GitHubCalendar from "react-github-calendar";

import {
  FaFigma,
  FaGitAlt,
  FaNodeJs,
  FaPython,
  FaReact,
  FaShopify,
} from "react-icons/fa";

import {
  SiExpress,
  SiFramer,
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiOpenai,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { TbBrandThreejs } from "react-icons/tb";

import avatar from "../assets/avatar.png";
import spaceBg from "../assets/space-bg.webp";
import outsideSlides from "../data/outsideCode.json";

const GITHUB_USER = "bhatiaarpit";

/* ============================================================
   QUICK FACTS
============================================================ */

const FACTS = [
  {
    label: "Based in",
    value: "Bengaluru, India",
  },
  {
    label: "Role",
    value: "Full-stack engineer",
  },
  {
    label: "Currently",
    value: "Working at RecurPay",
  },
  {
    label: "Availability",
    value: "Open to collaborations",
  },
];

/* ============================================================
   TECH STACK

   Brand colors are intentionally preserved.
============================================================ */

const TECH = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "Shopify",
    icon: FaShopify,
    color: "#95BF47",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
  },
  {
    name: "GraphQL",
    icon: SiGraphql,
    color: "#E10098",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#4169E1",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
  },
  {
    name: "Redis",
    icon: SiRedis,
    color: "#DC382D",
  },
  {
    name: "Express",
    icon: SiExpress,
    color: "#FFFFFF",
  },
  {
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    color: "#FFFFFF",
  },
  {
    name: "Three.js",
    icon: TbBrandThreejs,
    color: "#FFFFFF",
  },
  {
    name: "Framer",
    icon: SiFramer,
    color: "#FF0055",
  },
  {
    name: "Figma",
    icon: FaFigma,
    color: "#F24E1E",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
  },
  {
    name: "OpenAI",
    icon: SiOpenai,
    color: "#FFFFFF",
  },
];

/*
  Two rows move in opposite directions.
*/
const TECH_ROWS = [
  TECH.slice(0, 9),
  TECH.slice(9),
];

/* ============================================================
   LABEL
============================================================ */

const Label = ({ children }) => (
  <div className="flex items-center gap-4">
    <span className="h-px w-8 bg-[#BAF0BC]/60 sm:w-10" />

    <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#BAF0BC] sm:text-[10px]">
      {children}
    </span>
  </div>
);

/* ============================================================
   TILE
============================================================ */

const Tile = ({
  children,
  className = "",
  delay = 0,
}) => {
  const reduce = useReducedMotion();

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      initial={{
        opacity: 0,
        y: reduce ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-60px",
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        group relative overflow-hidden
        rounded-2xl
        border border-white/[0.11]
        bg-[#0b0c0c]
        ${className}
      `}
    >
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
        style={{
          background:
            "radial-gradient(450px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.035), transparent 65%)",
        }}
      />

      <div className="relative h-full">
        {children}
      </div>
    </motion.div>
  );
};

/* ============================================================
   INTERACTIVE DESCRIPTION WORD
============================================================ */

const InteractiveWord = ({
  children,
  accent = false,
}) => (
  <motion.span
    whileHover={{
      y: -1,
    }}
    transition={{
      duration: 0.2,
    }}
    className={`
      relative inline-block cursor-default
      transition-colors duration-300
      ${
        accent
          ? "text-[#E4F1E5]"
          : "text-[#E4F1E5]/75"
      }

      after:absolute
      after:bottom-[-2px]
      after:left-0
      after:h-px
      after:w-0
      after:bg-[#BAF0BC]
      after:transition-all
      after:duration-300
      hover:after:w-full
    `}
  >
    {children}
  </motion.span>
);

/* ============================================================
   TECH CAROUSEL
============================================================ */

const TechMarquee = () => {
  return (
    <div
      className="mt-6 space-y-2 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
      }}
    >
      <style>{`
        @keyframes about-tech-left {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @keyframes about-tech-right {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }
      `}</style>

      {TECH_ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`
            flex
            w-max
            hover:[animation-play-state:paused]
            motion-reduce:animate-none

            ${
              rowIndex === 0
                ? "animate-[about-tech-left_38s_linear_infinite]"
                : "animate-[about-tech-right_42s_linear_infinite]"
            }
          `}
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 gap-2 pr-2"
            >
              {row.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={`${item.name}-${copy}`}
                    className="
                      group/tech
                      flex
                      h-[68px]
                      w-[72px]
                      shrink-0
                      flex-col
                      items-center
                      justify-center
                      gap-1.5
                      rounded-xl
                      border border-white/[0.09]
                      bg-white/[0.012]
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:border-white/[0.2]
                      hover:bg-white/[0.035]
                    "
                  >
                    <Icon
                      aria-hidden="true"
                      className="
                        text-[21px]
                        opacity-90
                        transition-transform
                        duration-300
                        group-hover/tech:scale-110
                      "
                      style={{
                        color: item.color,
                      }}
                    />

                    <span
                      className="
                        max-w-[65px]
                        truncate
                        px-1
                        text-[9px]
                        font-medium
                        text-white/45
                        transition-colors
                        duration-300
                        group-hover/tech:text-white/80
                      "
                    >
                      {item.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
};

/* ============================================================
   QUICK FACTS
============================================================ */

const QuickFacts = () => {
  return (
    <div className="flex h-full flex-col p-5 sm:p-6">
      <Label>Quick facts</Label>

      <div className="mt-5 grid flex-1 gap-0 sm:grid-cols-2 lg:grid-cols-1">
        {FACTS.map((fact, index) => (
          <motion.div
            key={fact.label}
            initial={{
              opacity: 0,
              y: 8,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            className="
              flex
              flex-1
              flex-col
              justify-center
              gap-2
              border-b
              border-white/[0.08]
              py-4
              last:border-b-0
            "
          >
            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.25em]
                text-white/30
              "
            >
              {fact.label}
            </span>

            <span
              className="
                text-xs
                font-medium
                leading-relaxed
                text-white/80
              "
            >
              {fact.value}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================
   GITHUB ACTIVITY
============================================================ */

const GithubActivity = () => {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <Label>GitHub activity</Label>

        <span className="text-[9px] text-white/35 sm:text-[10px]">
          @{GITHUB_USER}
        </span>
      </div>

      <div className="mt-7 overflow-x-auto [direction:rtl]">
        <div className="w-max [direction:ltr]">
          <GitHubCalendar
            username={GITHUB_USER}
            colorScheme="dark"
            theme={{
              dark: [
                "#101312",
                "#1B2A21",
                "#304638",
                "#5F8C72",
                "#BAF0BC",
              ],
            }}
            hideTotalCount
            hideColorLegend
            fontSize={9}
            blockSize={9}
            blockMargin={3}
            style={{
              color: "#E4F1E5",
            }}
          />
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   OUTSIDE THE CODE

   Image/text comes from:
   src/data/outsideCode.json

   First slide uses:
   src/assets/space-bg.webp

   Changes every 10 seconds.
============================================================ */

const OutsideTheCode = () => {
  const reduce = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (
      reduce ||
      !outsideSlides ||
      outsideSlides.length <= 1
    ) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveIndex(
        (current) =>
          (current + 1) % outsideSlides.length
      );
    }, 10000);

    return () => {
      window.clearInterval(interval);
    };
  }, [reduce]);

  if (!outsideSlides?.length) {
    return null;
  }

  const slide = outsideSlides[activeIndex];

  /*
    First slide uses the imported space background.
    Other slides use their image from JSON.
  */
  const image =
    activeIndex === 0
      ? spaceBg
      : slide.image;

  return (
    <div className="relative min-h-[300px] overflow-hidden">
      {/* ======================================================
          BACKGROUND IMAGE
      ====================================================== */}

      <AnimatePresence mode="wait">
        <motion.img
          key={`${image}-${activeIndex}`}
          src={image}
          alt=""
          initial={{
            opacity: 0,
            scale: 1.05,
          }}
          animate={{
            opacity: 0.65,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 1.02,
          }}
          transition={{
            duration: 1,
            ease: "easeInOut",
          }}
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
          "
        />
      </AnimatePresence>

      {/* Dark overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black
          via-black/65
          to-black/15
        "
      />

      {/* Soft highlight */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.08),transparent_35%)]
        "
      />

      {/* ======================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          relative
          flex
          min-h-[300px]
          flex-col
          justify-between
          p-5
          sm:p-6
        "
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#BAF0BC]/70" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#BAF0BC]">
              {slide.eyebrow}
            </span>
          </div>

          {/* Animated text */}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.title}-${activeIndex}`}
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{
                duration: 0.5,
              }}
            >
              <h3
                className="
                  hero-display
                  mt-5
                  max-w-[330px]
                  text-3xl
                  leading-[0.92]
                  text-[#E4F1E5]
                  sm:text-[2.5rem]
                "
              >
                {slide.title}
              </h3>

              {slide.description && (
                <p
                  className="
                    mt-4
                    max-w-[340px]
                    text-xs
                    leading-relaxed
                    text-white/60
                  "
                >
                  {slide.description}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom */}

        <div>
          <div className="flex flex-wrap gap-2">
            {(slide.tags || []).map((tag) => (
              <span
                key={tag}
                className="
                  rounded-full
                  border
                  border-white/[0.18]
                  bg-black/30
                  px-3
                  py-1.5
                  text-[8px]
                  uppercase
                  tracking-[0.12em]
                  text-white/70
                  backdrop-blur-sm
                "
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Slide indicator */}

          {outsideSlides.length > 1 && (
            <div className="mt-5 flex items-center gap-1.5">
              {outsideSlides.map((_, index) => (
                <span
                  key={index}
                  className={`
                    h-1 rounded-full
                    transition-all duration-500

                    ${
                      index === activeIndex
                        ? "w-5 bg-[#BAF0BC]"
                        : "w-1 bg-white/25"
                    }
                  `}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   ABOUT
============================================================ */

const About = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="
        bg-[#0d0e0e]
        px-5
        py-20
        text-[#E4F1E5]
        sm:px-8
        md:px-10
        md:py-28
      "
    >
      {/* ======================================================
          HERO
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: reduce ? 0 : 24,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          margin: "-80px",
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Label>About</Label>

        {/* ====================================================
            AVATAR + TITLE + DESCRIPTION
        ==================================================== */}

        <div
          className="
            mt-6
            grid
            gap-7
            md:grid-cols-[132px_minmax(0,1fr)]
            md:gap-8
            lg:gap-10
          "
        >
          {/* Avatar */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              scale: 1.04,
              rotate: 1,
            }}
            className="
              relative
              h-[88px]
              w-[88px]
              shrink-0
              self-start
              sm:h-[104px]
              sm:w-[104px]
              md:h-[120px]
              md:w-[120px]
              lg:h-[132px]
              lg:w-[132px]
            "
          >
            <div
              className="
                absolute
                -inset-1
                rounded-full
                border
                border-white/[0.16]
              "
            />

            <div
              className="
                absolute
                -inset-3
                rounded-full
                bg-white/[0.02]
                blur-xl
              "
            />

            <img
              src={avatar}
              alt="Arpit Bhatia"
              className="
                relative
                h-full
                w-full
                rounded-full
                object-cover
              "
            />

            {/* Online indicator */}

            <span
              className="
                absolute
                bottom-0
                right-0
                h-3
                w-3
                rounded-full
                border-2
                border-[#0d0e0e]
                bg-[#BAF0BC]
                sm:h-3.5
                sm:w-3.5
              "
            />
          </motion.div>

          {/* Heading + Description */}

          <div>
            <h2
              className="
                hero-display
                text-[clamp(2.7rem,6.5vw,5.4rem)]
                leading-[0.88]
                tracking-[-0.045em]
                text-[#E4F1E5]
              "
            >
              Holaa,
              <span className="font-serif font-normal italic">
                {" "}
                I&apos;m Arpit
              </span>
            </h2>

            <div
              className="
                mt-6
                max-w-5xl
                text-[16px]
                leading-[1.7]
                sm:text-lg
                lg:text-[1.2rem]
                lg:leading-[1.6]
              "
            >
              <p>
                I&apos;m Arpit, a{" "}
                <InteractiveWord accent>
                  full-stack engineer
                </InteractiveWord>{" "}
                based in Bengaluru. I build thoughtful digital products from
                idea to execution, combining{" "}
                <InteractiveWord>
                  engineering
                </InteractiveWord>
                ,{" "}
                <InteractiveWord>
                  design
                </InteractiveWord>
                , and{" "}
                <InteractiveWord accent>
                  AI
                </InteractiveWord>{" "}
                to solve real problems. I enjoy turning complex ideas into{" "}
                <InteractiveWord>
                  simple, intelligent experiences
                </InteractiveWord>{" "}
                that are fast, reliable, and enjoyable to use.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ======================================================
          CONTENT
      ====================================================== */}

      <div className="mt-12 space-y-3 md:mt-16">

        {/* ====================================================
            TECH + QUICK FACTS
        ==================================================== */}

        <div className="grid gap-3 lg:grid-cols-12">

          {/* Tech */}

          <Tile
            className="lg:col-span-8"
            delay={0.05}
          >
            <div className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <Label>Tech I work with</Label>

                <span className="hidden text-[9px] text-white/30 sm:block">
                  Tools I use to turn ideas into products
                </span>
              </div>

              <div className="flex-1">
                <TechMarquee />
              </div>
            </div>
          </Tile>

          {/* Quick Facts */}

          <Tile
            className="lg:col-span-4"
            delay={0.1}
          >
            <QuickFacts />
          </Tile>

        </div>

        {/* ====================================================
            GITHUB + OUTSIDE THE CODE
        ==================================================== */}

        <div className="grid gap-3 lg:grid-cols-12">

          {/* GitHub */}

          <Tile
            className="lg:col-span-8"
            delay={0.15}
          >
            <GithubActivity />
          </Tile>

          {/* Outside */}

          <Tile
            className="lg:col-span-4"
            delay={0.2}
          >
            <OutsideTheCode />
          </Tile>

        </div>

      </div>
    </section>
  );
};

export default About;
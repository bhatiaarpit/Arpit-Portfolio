import ExperienceSection from "../components/ExperienceSection.jsx";
import data from "../data/experience.json";

const Experience = () => {
  return (
    <div className="bg-graphite px-5 py-20 text-[#E4F1E5] sm:px-8 md:px-10 md:py-28">
      <div className="max-w-6xl">
        <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#BAF0BC] sm:text-xs">
          <span className="h-px w-8 bg-[#BAF0BC]/70 sm:w-12" />
          Experience
        </p>
        <h2 className="hero-display mt-5 text-[clamp(2rem,6.5vw,5.5rem)] leading-[0.98] text-[#E4F1E5]">
          Where I have worked
        </h2>
        <ExperienceSection experiences={data.experiences} />
      </div>
    </div>
  );
};

export default Experience;
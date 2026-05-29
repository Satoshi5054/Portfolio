import { skills } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="px-4 sm:px-6 lg:px-8 py-20 max-w-screen-2xl mx-auto">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-700 mb-3">
          Skills
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          Tools and technologies I use across the projects here.
        </h2>
      </div>

      <div className="max-w-5xl flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm text-sky-700 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;

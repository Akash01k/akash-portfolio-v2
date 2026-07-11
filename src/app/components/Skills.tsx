import FadeIn from "./FadeIn";

export default function Skills() {
  const skillCategories = [
    {
      title: "Process Engineering",
      skills: [
        "PFD",
        "P&ID",
        "Process Design",
        "Heat & Material Balance",
        "Process Analysis",
      ],
    },
    {
      title: "Simulation & Design",
      skills: [
        "Aspen HYSYS (Basic)",
        "AutoCAD",
      ],
    },
    {
      title: "Programming",
      skills: [
        "Python",
        "MATLAB (Basic)",
      ],
    },
    {
      title: "Engineering Tools",
      skills: [
        "MS Excel",
        "Origin",
        "Microsoft PowerPoint",
        "Microsoft Word",
      ],
    },
    {
      title: "Industrial Knowledge",
      skills: [
        "Oil & Gas",
        "Fertilizer",
        "QA/QC",
        "HPLC",
        "ICP-OES",
        "CHNS Analyzer",
        "Scrubber Systems",
      ],
    },
    {
      title: "Soft Skills",
      skills: [
        "Leadership",
        "Communication",
        "Problem Solving",
        "Teamwork",
        "Analytical Thinking",
      ],
    },
  ];

  return (
    <FadeIn>
      <section
        id="skills"
        className="py-24 px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-4">
            Skills
          </h2>

          <p className="text-center text-slate-400 mb-14">
            Technical skills, engineering tools and industrial expertise.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-[#0b1724] border border-slate-700 rounded-2xl p-6 hover:border-cyan-400 transition duration-300"
              >
                <h3 className="text-xl font-bold text-cyan-400 mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}
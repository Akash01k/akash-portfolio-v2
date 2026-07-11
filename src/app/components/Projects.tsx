import FadeIn from "./FadeIn";

export default function Projects() {
  const projects = [
    {
      title: "Hydrogen Generation from Sarkanda Biomass",
      duration: "Academic Project | Oct 2025",
      description:
        "Investigated hydrogen production from Sarkanda (Tripidium bengalense) biomass using gasification, pyrolysis and fermentation. Prepared and characterized biomass samples while analyzing the effect of process conditions on hydrogen generation efficiency.",
      technologies: [
        "Hydrogen",
        "Biomass",
        "Gasification",
        "Pyrolysis",
        "Renewable Energy",
      ],
    },
    {
      title: "Process Synthesis & Renewable Bioenergy Production",
      duration: "Academic Project | Oct 2024",
      description:
        "Studied multiple biomass conversion routes including combustion, fermentation and pyrolysis. Evaluated process sustainability, performance and feasibility for renewable bioenergy production.",
      technologies: [
        "Process Design",
        "Bioenergy",
        "Fermentation",
        "Combustion",
      ],
    },
    {
      title: "Green Hydrogen for Sustainable Energy Transition",
      duration: "Research Project | Oct 2024",
      description:
        "Analyzed green hydrogen production technologies, storage systems, transportation challenges and industrial applications to understand its role in future sustainable energy systems.",
      technologies: [
        "Green Hydrogen",
        "Energy",
        "Sustainability",
      ],
    },
    {
      title: "Low Salinity Water Injection (ONGC)",
      duration: "Industry Project | Dec 2024",
      description:
        "Worked on Enhanced Oil Recovery using Low Salinity Water Injection (LSWI). Studied BFDs, PFDs, P&IDs and evaluated reservoir parameters affecting production performance.",
      technologies: [
        "Oil & Gas",
        "Process Engineering",
        "PFD",
        "P&ID",
        "EOR",
      ],
    },
  ];

  return (
    <FadeIn>
      <section
        id="projects"
        className="py-24 px-6 md:px-10 bg-[#0b1724]"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-4">
            Projects
          </h2>

          <p className="text-center text-slate-400 mb-14 max-w-2xl mx-auto">
            Academic research and industrial projects focused on process
            engineering, renewable energy and sustainable chemical technologies.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-[#08131d] border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
              >
                <p className="text-cyan-400 text-sm mb-2">
                  {project.duration}
                </p>

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-slate-300 leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm"
                    >
                      {tech}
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
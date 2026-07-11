import FadeIn from "./FadeIn";

export default function Experience() {
  const experiences = [
    {
      company: "ONGC",
      role: "Process Engineering Intern",
      duration: "Dec 2024",
      points: [
        "Worked on Low Salinity Water Injection (LSWI) for Enhanced Oil Recovery.",
        "Studied Process Flow Diagrams (PFDs) and Piping & Instrumentation Diagrams (P&IDs).",
        "Prepared Block Flow Diagrams and understood process engineering workflows.",
      ],
    },
    {
      company: "Vanita Agro Chem",
      role: "Chemical Engineering Intern",
      duration: "Jun 2024",
      points: [
        "Learned fertilizer manufacturing processes.",
        "Worked with HPLC, ICP-OES and CHNS Analyzer.",
        "Studied scrubber systems, QA/QC and industrial operations.",
      ],
    },
  ];

  return (
    <FadeIn>
      <section id="experience" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-16">
            Experience
          </h2>

          <div className="relative border-l-2 border-cyan-400 ml-4">
            {experiences.map((exp, index) => (
              <div key={index} className="mb-14 ml-8 relative">
                <div className="absolute -left-[42px] w-5 h-5 rounded-full bg-cyan-400 border-4 border-[#08131d]" />

                <div className="bg-[#0b1724] rounded-2xl border border-slate-700 p-8 hover:border-cyan-400 transition duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">
                        {exp.company}
                      </h3>

                      <p className="text-cyan-400 mt-1">
                        {exp.role}
                      </p>
                    </div>

                    <p className="text-slate-400 mt-3 md:mt-0">
                      {exp.duration}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-slate-300">
                    {exp.points.map((point, i) => (
                      <li key={i}>• {point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
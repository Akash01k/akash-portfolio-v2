import FadeIn from "./FadeIn";

export default function Achievements() {
  const achievements = [
    {
      title: "DISHA'25 Mentorship Program",
      role: "Student Mentor",
      description:
        "Mentored government school students and guided them in academics, career planning and personal development.",
    },
    {
      title: "Technex'24",
      role: "Operation Executive",
      description:
        "Managed operations and coordinated 7+ events, ensuring smooth execution and team coordination.",
    },
    {
      title: "FMC Weekend'23",
      role: "Event Coordinator",
      description:
        "Coordinated event planning, logistics and participant management for one of the institute's major events.",
    },
    {
      title: "SOCHEM, IIT (BHU)",
      role: "Design Executive",
      description:
        "Designed promotional content and supported technical and departmental events for the Society of Chemical Engineering.",
    },
    {
      title: "1st Place",
      role: "Short Film & Ad Film Competition",
      description:
        "Won first place in institute-level Short Film and Ad Film competitions conducted by Cine Club, IIT (BHU).",
    },
  ];

  return (
    <FadeIn>
      <section
        id="achievements"
        className="py-24 px-6 md:px-10 bg-[#0b1724]"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-4">
            Leadership & Achievements
          </h2>

          <p className="text-center text-slate-400 mb-14">
            Leadership experience, mentoring and extracurricular achievements.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-[#08131d] border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 transition duration-300"
              >
                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="text-cyan-400 mt-2">{item.role}</p>

                <p className="text-slate-300 mt-5 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
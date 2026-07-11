import FadeIn from "./FadeIn";
import {
  FaBriefcase,
  FaProjectDiagram,
  FaTools,
  FaUsers,
} from "react-icons/fa";

export default function Stats() {
  const stats = [
    {
      icon: <FaBriefcase size={30} />,
      number: "2+",
      title: "Internships",
    },
    {
      icon: <FaProjectDiagram size={30} />,
      number: "4+",
      title: "Projects",
    },
    {
      icon: <FaTools size={30} />,
      number: "15+",
      title: "Technical Skills",
    },
    {
      icon: <FaUsers size={30} />,
      number: "5+",
      title: "Leadership Roles",
    },
  ];

  return (
    <FadeIn>
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-[#0b1724] border border-slate-700 rounded-2xl p-8 text-center hover:border-cyan-400 transition duration-300"
              >
                <div className="text-cyan-400 flex justify-center mb-5">
                  {item.icon}
                </div>

                <h3 className="text-4xl font-bold">
                  {item.number}
                </h3>

                <p className="text-slate-400 mt-2">
                  {item.title}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}
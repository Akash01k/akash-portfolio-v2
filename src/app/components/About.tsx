import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section
        id="about"
        className="py-24 px-6 md:px-10 bg-[#0b1724]"
      >
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-cyan-400">
            About Me
          </h2>

          <p className="text-slate-300 text-lg leading-8 mt-10 text-center max-w-4xl mx-auto">
            I am{" "}
            <span className="text-cyan-400 font-semibold">
              Akash Kadam
            </span>
            , a Chemical Engineering graduate from{" "}
            <span className="text-white font-semibold">
              IIT (BHU) Varanasi
            </span>
            .

            <br />
            <br />

            I am passionate about Process Engineering, Process Design,
            Oil & Gas, Fertilizer Industries, Renewable Energy, Process
            Safety and Industrial Innovation.

            <br />
            <br />

            My objective is to build a strong career in the chemical
            process industry by solving real-world engineering
            challenges while continuously learning and contributing to
            sustainable industrial development.
          </p>

        </div>
      </section>
    </FadeIn>
  );
}
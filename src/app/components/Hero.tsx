"use client";

import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 bg-[#08131d]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <p className="text-cyan-400 font-semibold tracking-widest uppercase">
            Welcome to my Portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
            Hi, I'm{" "}
            <span className="text-cyan-400">
              Akash Kadam
            </span>
          </h1>

          <div className="text-2xl md:text-3xl font-semibold mt-8 h-14 text-slate-300">
            <TypeAnimation
              sequence={[
                "Chemical Engineer",
                2000,
                "Process Engineer",
                2000,
                "Oil & Gas Enthusiast",
                2000,
                "Renewable Energy Learner",
                2000,
                "Future Process Design Engineer",
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>

          <p className="text-slate-400 text-lg leading-8 mt-8 max-w-2xl">
            Chemical Engineering graduate from IIT (BHU) Varanasi with
            internship experience at ONGC and Vanita Agro Chem.
            Passionate about Process Engineering, Process Design,
            Oil & Gas, Fertilizer, Renewable Energy and Industrial Innovation.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="/resume.pdf"
              download
              className="bg-cyan-400 text-black font-semibold px-7 py-4 rounded-xl flex items-center gap-3 hover:bg-cyan-300 transition"
            >
              <FaDownload />
              Download Resume
            </a>

            <a
              href="https://www.linkedin.com/in/akashkadam0101/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-400 text-cyan-400 px-7 py-4 rounded-xl flex items-center gap-3 hover:bg-cyan-400 hover:text-black transition"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="w-80 h-80 md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-r from-cyan-400/30 to-blue-500/20 blur-3xl absolute"></div>

          <img
  src="/assets/profile.png"
  alt="Akash Kadam"
  className="relative w-72 md:w-96 rounded-full border-4 border-cyan-400 shadow-2xl object-cover"
/>

        </div>

      </div>
    </section>
  );
}
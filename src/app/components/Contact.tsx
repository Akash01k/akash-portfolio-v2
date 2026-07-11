import FadeIn from "./FadeIn";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

export default function Contact() {
  return (
    <FadeIn>
      <section
        id="contact"
        className="py-24 px-6 md:px-10 bg-[#0b1724]"
      >
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-cyan-400 mb-4">
            Let's Connect
          </h2>

          <p className="text-center text-slate-400 mb-14">
            I'm always open to discussing Process Engineering, Chemical
            Engineering opportunities, internships, graduate roles, and
            industrial collaborations.
          </p>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Information */}

            <div className="bg-[#08131d] rounded-2xl border border-slate-700 p-8">

              <h3 className="text-2xl font-semibold mb-8">
                Contact Information
              </h3>

              {/* Email */}

              <a
                href="mailto:akashkadam0110@gmail.com"
                className="flex items-center gap-4 mb-7 hover:text-cyan-400 transition"
              >
                <FaEnvelope className="text-cyan-400 text-xl" />

                <div>
                  <p className="text-slate-400 text-sm">
                    Email
                  </p>

                  <p>
                    akashkadam0110@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone */}

              <a
                href="tel:+919657468015"
                className="flex items-center gap-4 mb-7 hover:text-cyan-400 transition"
              >
                <FaPhone className="text-cyan-400 text-xl" />

                <div>
                  <p className="text-slate-400 text-sm">
                    Phone
                  </p>

                  <p>
                    +91 9657468015
                  </p>
                </div>
              </a>

              {/* Location */}

              <div className="flex items-center gap-4 mb-7">
                <FaMapMarkerAlt className="text-cyan-400 text-xl" />

                <div>
                  <p className="text-slate-400 text-sm">
                    Location
                  </p>

                  <p>
                    Maharashtra, India
                  </p>
                </div>
              </div>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/akashkadam0101/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-cyan-400 transition"
              >
                <FaLinkedin className="text-cyan-400 text-xl" />

                <div>
                  <p className="text-slate-400 text-sm">
                    LinkedIn
                  </p>

                  <p>
                    linkedin.com/in/akashkadam0101
                  </p>
                </div>
              </a>

            </div>

            {/* Resume */}

            <div className="bg-[#08131d] rounded-2xl border border-slate-700 p-8 flex flex-col justify-center">

              <h3 className="text-2xl font-semibold mb-5">
                Download Resume
              </h3>

              <p className="text-slate-400 leading-7 mb-8">
                Download my latest resume to learn more about my education,
                internships, technical skills, academic projects and
                leadership experience.
              </p>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-3 bg-cyan-400 text-black font-semibold px-6 py-4 rounded-xl hover:bg-cyan-300 transition"
              >
                <FaDownload />
                Download Resume
              </a>

            </div>

          </div>

        </div>
      </section>
    </FadeIn>
  );
}
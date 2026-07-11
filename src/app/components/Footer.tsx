import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#08131d] border-t border-slate-700 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-cyan-400">
            Akash Kadam
          </h2>

          <p className="text-slate-400 mt-2">
            Chemical Engineer | IIT (BHU) Varanasi
          </p>
        </div>

        <div className="flex gap-6 text-2xl mt-6 md:mt-0">

          <a
            href="mailto:akashkadam0110@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="tel:+919657468015"
            className="hover:text-cyan-400 transition"
          >
            <FaPhone />
          </a>

          <a
            href="https://www.linkedin.com/in/akashkadam0101/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <p className="text-center text-slate-500 mt-8 text-sm">
        © {new Date().getFullYear()} Akash Kadam. All Rights Reserved.
      </p>
    </footer>
  );
}
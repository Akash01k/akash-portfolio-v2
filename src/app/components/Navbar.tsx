"use client";

import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "About",
    "Experience",
    "Projects",
    "Skills",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-[#08131d]/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold tracking-widest text-cyan-400">
          AKASH
        </h1>

        <div className="hidden md:flex gap-10">
          {links.map((link) => (
            <a
              key={link}
              href={"#" + link.toLowerCase()}
              className="hover:text-cyan-400 transition"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl"
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>

      </div>

      {open && (
        <div className="md:hidden bg-slate-900">
          {links.map((link) => (
            <a
              key={link}
              href={"#" + link.toLowerCase()}
              className="block py-4 px-8 border-b border-slate-800"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-bg/60 border-b border-white/5" : ""
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <a href="#top" className="group flex items-center gap-2">
          <span className="relative inline-block h-8 w-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue shadow-[0_0_20px_-2px_rgba(139,92,246,0.7)]">
            <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-white">
              P
            </span>
          </span>
          <span className="font-display font-semibold text-white">
            Pralipta<span className="text-accent-purple">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/70 hover:text-white transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-accent-purple to-accent-blue group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <a href="#contact" className="hidden md:inline-flex btn-primary !py-2 !px-5 text-sm">
          Hire Me
        </a>

        <button
          className="md:hidden text-white/80 hover:text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-bg/90 backdrop-blur-xl">
          <div className="container-x py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white py-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary justify-center mt-2"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

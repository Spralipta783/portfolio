"use client";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="absolute inset-0 bg-grid -z-10" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/80"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for freelance projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          Hi, I'm <span className="gradient-text">Pralipta Swain</span>
          <br />
          I build backends that <span className="gradient-text">scale</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-white/70 leading-relaxed"
        >
          Full-stack developer specializing in <span className="text-white">Node.js</span>,{" "}
          <span className="text-white">MongoDB</span>, and{" "}
          <span className="text-white">production-ready REST APIs</span>. I help
          startups and businesses ship reliable products — fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="btn-primary">
            Start a Project <ArrowRight size={18} />
          </a>
          <a href="#projects" className="btn-ghost">
            View My Work
          </a>
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
          >
            <Download size={16} /> Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex items-center gap-4"
        >
          <SocialIcon href="https://github.com/Spralipta783" Icon={Github} label="GitHub" />
          <SocialIcon href="https://www.linkedin.com/in/pralipta-swain" Icon={Linkedin} label="LinkedIn" />
          <SocialIcon href="mailto:swainpralipta0@gmail.com" Icon={Mail} label="Email" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 glass rounded-2xl p-5 flex flex-wrap items-center gap-6 text-sm text-white/60"
        >
          <span className="inline-flex items-center gap-2 text-white/80">
            <Sparkles size={16} className="text-accent-purple" /> Trusted tech stack
          </span>
          <Tech label="Node.js" />
          <Tech label="Express" />
          <Tech label="MongoDB" />
          <Tech label="Redis" />
          <Tech label="AWS" />
          <Tech label="Next.js" />
          <Tech label="React" />
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({ href, Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
    >
      <Icon size={18} />
    </a>
  );
}

function Tech({ label }) {
  return (
    <span className="inline-flex items-center rounded-md bg-white/5 border border-white/10 px-3 py-1 text-white/80">
      {label}
    </span>
  );
}

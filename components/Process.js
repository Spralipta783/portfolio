"use client";
import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Discover",
    desc: "We jump on a call to understand your goals, constraints, and users. I'll ask the right questions.",
  },
  {
    n: "02",
    title: "Plan",
    desc: "You get a clear scope, timeline, milestones, and fixed pricing — no surprises.",
  },
  {
    n: "03",
    title: "Build",
    desc: "I ship in small increments. You see progress every few days and can course-correct anytime.",
  },
  {
    n: "04",
    title: "Launch & Support",
    desc: "Deployment, handover, documentation, and post-launch support so you don't get stuck.",
  },
];

export default function Process() {
  return (
    <section id="process" className="container-x py-24">
      <div className="text-center mb-14">
        <div className="section-label justify-center">
          <span className="h-px w-6 bg-accent-purple" /> How We Work
        </div>
        <h2 className="section-title">
          A simple, <span className="gradient-text">transparent process</span>
        </h2>
        <p className="max-w-xl mx-auto text-white/70">
          No ambiguity, no last-minute surprises. Just steady, honest progress
          — the way freelance collaboration should be.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="relative card"
          >
            <div className="font-display text-5xl font-bold gradient-text opacity-90">
              {s.n}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

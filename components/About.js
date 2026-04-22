"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const highlights = [
  "Built production APIs handling 100k+ requests/day",
  "Expert in Node.js, Express, MongoDB, Redis, and AWS",
  "Integrated payments (Razorpay, Stripe), SMS, email, and third-party APIs",
  "Delivered health-tech, fintech, and e-commerce backends",
];

export default function About() {
  return (
    <section id="about" className="container-x py-24">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2"
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/40 via-accent-blue/30 to-accent-pink/40" />
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="font-display text-[140px] font-bold text-white/90 select-none">
                PS
              </div>
            </div>
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
          </div>

          <div className="mt-6 glass rounded-2xl p-5">
            <div className="text-xs uppercase tracking-[0.2em] text-white/50 mb-2">
              Currently
            </div>
            <div className="text-white/90">
              Building scalable APIs & taking on freelance clients
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3"
        >
          <div className="section-label">
            <span className="h-px w-6 bg-accent-purple" /> About Me
          </div>
          <h2 className="section-title">
            Turning ideas into <span className="gradient-text">reliable software</span>
          </h2>
          <p className="text-white/70 leading-relaxed">
            I'm a full-stack developer with deep expertise in backend engineering.
            Over the past few years, I've designed and shipped backends for
            health-tech platforms, e-commerce apps, and SaaS products — focusing
            on performance, security, and clean architecture.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed">
            My sweet spot is Node.js + MongoDB, but I work across the stack and
            love solving real business problems. Whether you need a new API from
            scratch, a performance audit, or an engineer to join your team —
            I've got you.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-white/80">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple to-accent-blue">
                  <Check size={12} className="text-white" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

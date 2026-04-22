"use client";
import { motion } from "framer-motion";
import { Server, Database, Zap, Plug, ShieldCheck, Code2 } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Backend API Development",
    desc: "Scalable REST APIs with Node.js & Express — designed for performance, tested, and production-ready.",
    tag: "From $800",
  },
  {
    icon: Database,
    title: "Database Design & Optimization",
    desc: "MongoDB schema design, indexing, aggregation pipelines, and query performance tuning.",
    tag: "From $500",
  },
  {
    icon: Plug,
    title: "Third-Party Integrations",
    desc: "Stripe, Razorpay, Twilio, AWS, Mailgun, TryVital, and more — integrated cleanly and reliably.",
    tag: "From $400",
  },
  {
    icon: Zap,
    title: "Performance Audits",
    desc: "Deep-dive audit of your existing backend. I'll find bottlenecks and ship fixes that move the needle.",
    tag: "From $600",
  },
  {
    icon: ShieldCheck,
    title: "Authentication & Security",
    desc: "JWT, OAuth, role-based access, rate limiting, and security hardening for your APIs.",
    tag: "From $500",
  },
  {
    icon: Code2,
    title: "MVP Development",
    desc: "Have an idea? I'll build the full-stack MVP end-to-end so you can validate fast and iterate.",
    tag: "Project-based",
  },
];

export default function Services() {
  return (
    <section id="services" className="container-x py-24">
      <div className="text-center mb-14">
        <div className="section-label justify-center">
          <span className="h-px w-6 bg-accent-purple" /> What I Do
        </div>
        <h2 className="section-title">
          Services that <span className="gradient-text">grow your product</span>
        </h2>
        <p className="max-w-2xl mx-auto text-white/70">
          End-to-end backend and full-stack expertise, packaged for founders and
          teams who need to move fast without cutting corners.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card group"
          >
            <div className="flex items-start justify-between">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border border-white/10 group-hover:from-accent-purple/40 group-hover:to-accent-blue/40 transition-all">
                <s.icon size={22} className="text-accent-purple" />
              </div>
              <span className="text-xs font-medium text-white/60 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                {s.tag}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a href="#contact" className="btn-primary">
          Let's discuss your project
        </a>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowRight, MapPin, Calendar } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="container-x py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 md:p-14"
      >
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-purple/30 blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-blue/30 blur-[100px]" />

        <div className="relative grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-3">
            <div className="section-label">
              <span className="h-px w-6 bg-accent-purple" /> Let's Talk
            </div>
            <h2 className="section-title">
              Have a project? <br />
              <span className="gradient-text">Let's build it together.</span>
            </h2>
            <p className="text-white/70 max-w-xl">
              Whether you need a new backend, a performance audit, or a full-stack
              partner for your startup — I'd love to hear about it. I typically
              reply within 24 hours.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:swainpralipta0@gmail.com?subject=Freelance%20Project%20Inquiry"
                className="btn-primary"
              >
                Email Me <ArrowRight size={18} />
              </a>
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Calendar size={18} /> Book a Call
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://github.com/Spralipta783"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/pralipta-swain"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:swainpralipta0@gmail.com"
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <InfoCard
              Icon={Mail}
              label="Email"
              value="swainpralipta0@gmail.com"
              href="mailto:swainpralipta0@gmail.com"
            />
            <InfoCard
              Icon={MapPin}
              label="Based in"
              value="India · Working globally"
            />
            <InfoCard
              Icon={Calendar}
              label="Availability"
              value="Accepting new projects"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function InfoCard({ Icon, label, value, href }) {
  const Inner = (
    <div className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-white/20 transition-all">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border border-white/10">
        <Icon size={18} className="text-accent-purple" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-widest text-white/50">
          {label}
        </div>
        <div className="text-white/90 text-sm mt-0.5">{value}</div>
      </div>
    </div>
  );
  if (href) return <a href={href}>{Inner}</a>;
  return Inner;
}

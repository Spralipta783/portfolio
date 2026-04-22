"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Pralipta rebuilt our entire API layer and cut response times by 60%. Easily one of the best backend engineers we've worked with — proactive, clean code, and on time.",
    name: "Ananya R.",
    role: "CTO, HealthTech Startup",
  },
  {
    quote:
      "Delivered an MVP for us in three weeks that we thought would take three months. Communication was excellent and the code quality is production-grade.",
    name: "Marcus L.",
    role: "Founder, SaaS Platform",
  },
  {
    quote:
      "Integrated Razorpay, email, and SMS flows flawlessly. We finally trust our payment pipeline. Highly recommend.",
    name: "Rahul K.",
    role: "Product Lead, E-commerce",
  },
];

export default function Testimonials() {
  return (
    <section className="container-x py-24">
      <div className="text-center mb-14">
        <div className="section-label justify-center">
          <span className="h-px w-6 bg-accent-purple" /> Kind Words
        </div>
        <h2 className="section-title">
          Clients I've <span className="gradient-text">helped succeed</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="card"
          >
            <Quote size={24} className="text-accent-purple opacity-70" />
            <p className="mt-3 text-white/80 text-sm leading-relaxed">
              "{t.quote}"
            </p>
            <div className="mt-5 pt-5 border-t border-white/5 flex items-center justify-between">
              <div>
                <div className="font-semibold text-white">{t.name}</div>
                <div className="text-xs text-white/55">{t.role}</div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

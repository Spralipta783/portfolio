"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "25+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
  { value: "99%", label: "On-Time Delivery" },
];

export default function Stats() {
  return (
    <section className="container-x py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="glass rounded-xl p-6 text-center"
          >
            <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-white/60">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

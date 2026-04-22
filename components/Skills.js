"use client";
import { motion } from "framer-motion";

const groups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "GraphQL", "WebSockets", "Microservices"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "Redis", "Mongoose", "Aggregation Pipelines"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, SES, Lambda)", "Docker", "CI/CD", "Nginx", "CloudFront"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Integrations",
    items: ["Razorpay", "Stripe", "Twilio", "Mailgun", "Google Cloud APIs", "TryVital"],
  },
];

export default function Skills() {
  return (
    <section className="container-x py-24">
      <div className="text-center mb-14">
        <div className="section-label justify-center">
          <span className="h-px w-6 bg-accent-purple" /> Tech Stack
        </div>
        <h2 className="section-title">
          Tools I use to <span className="gradient-text">ship fast</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="card"
          >
            <h3 className="font-display font-semibold text-lg text-white">
              {g.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/75 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

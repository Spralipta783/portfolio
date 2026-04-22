"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Breathe Again — Health & Wellness API",
    desc: "Backend for a health platform: wearable data sync (TryVital), meal planning AI, payments (Razorpay), and social features. Handles 40+ Mongoose models and 100+ endpoints.",
    tags: ["Node.js", "Express", "MongoDB", "Redis", "AWS"],
    impact: "100+ endpoints · 40+ data models",
    gradient: "from-purple-500/30 to-blue-500/30",
    featured: true,
  },
  {
    title: "Restaurant Management Suite",
    desc: "End-to-end platform for admin and chef portals — order management, real-time notifications, and inventory tracking. Built with a scalable REST architecture.",
    tags: ["Node.js", "React", "MongoDB", "WebSockets"],
    impact: "Real-time ops for multi-outlet chains",
    gradient: "from-pink-500/30 to-purple-500/30",
    featured: true,
  },
  {
    title: "Payment Integration Platform",
    desc: "Secure Razorpay & Stripe integration with webhook handling, retry logic, reconciliation, and fraud flagging.",
    tags: ["Node.js", "Razorpay", "Stripe", "PostgreSQL"],
    impact: "Processed thousands of transactions securely",
    gradient: "from-blue-500/30 to-cyan-500/30",
    featured: true,
  },
  {
    title: "Wearable Data Aggregator",
    desc: "OAuth-based integration with TryVital aggregating data from Fitbit, Apple Health, Garmin, Oura into a unified analytics layer.",
    tags: ["Node.js", "OAuth", "TryVital", "MongoDB"],
    impact: "Unified 6+ wearable sources",
    gradient: "from-emerald-500/30 to-blue-500/30",
    featured: true,
  },
  {
    title: "Real-time Chat & Notification API",
    desc: "Socket.io-based chat service with private/group rooms, typing indicators, read receipts, and push notifications via FCM.",
    tags: ["Node.js", "Socket.io", "Redis", "FCM"],
    impact: "Handles concurrent rooms at low latency",
    gradient: "from-amber-500/30 to-pink-500/30",
  },
  {
    title: "JWT Auth & RBAC Microservice",
    desc: "Reusable authentication service with JWT, refresh tokens, role-based access control, rate limiting, and device tracking.",
    tags: ["Node.js", "JWT", "Redis", "Express"],
    impact: "Plug-and-play auth for multiple apps",
    gradient: "from-indigo-500/30 to-purple-500/30",
  },
  {
    title: "AI Meal Planning Engine",
    desc: "Personalized meal plan generator using user preferences, allergies, calorie goals, and a Mongo-backed recipe catalog with nutrition tagging.",
    tags: ["Node.js", "MongoDB", "OpenAI API", "Aggregation"],
    impact: "Generates plans in <2s per user",
    gradient: "from-rose-500/30 to-orange-500/30",
  },
  {
    title: "E-commerce REST API",
    desc: "Complete storefront backend: catalog, cart, inventory, orders, coupons, and checkout with Razorpay. Includes admin dashboard API.",
    tags: ["Node.js", "Express", "MongoDB", "Razorpay"],
    impact: "Full multi-tenant SaaS backend",
    gradient: "from-teal-500/30 to-emerald-500/30",
  },
  {
    title: "SMS & Email Notification Service",
    desc: "Unified messaging layer wrapping Twilio, Mailgun, and AWS SES with template rendering, queueing, retries, and delivery analytics.",
    tags: ["Node.js", "Twilio", "Mailgun", "AWS SES"],
    impact: "Reliable multi-channel delivery",
    gradient: "from-cyan-500/30 to-blue-500/30",
  },
  {
    title: "File Upload & CDN Pipeline",
    desc: "Secure S3 uploads with pre-signed URLs, image optimization, CloudFront delivery, virus scanning, and quota enforcement.",
    tags: ["Node.js", "AWS S3", "CloudFront", "Sharp"],
    impact: "Handles GB/day with signed URLs",
    gradient: "from-violet-500/30 to-fuchsia-500/30",
  },
  {
    title: "URL Shortener with Analytics",
    desc: "Short-link service with click tracking, geo/device analytics dashboards, custom slugs, and expiring links. Redis-backed for speed.",
    tags: ["Node.js", "Redis", "MongoDB", "Next.js"],
    impact: "Sub-50ms redirect latency",
    gradient: "from-sky-500/30 to-indigo-500/30",
  },
  {
    title: "Scheduled Jobs & Cron System",
    desc: "Distributed cron runner with retries, locks, observability, and a dashboard for queueing one-off and recurring jobs.",
    tags: ["Node.js", "BullMQ", "Redis", "MongoDB"],
    impact: "Zero missed jobs in production",
    gradient: "from-lime-500/30 to-green-500/30",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="container-x py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <div className="section-label">
            <span className="h-px w-6 bg-accent-purple" /> Selected Work
          </div>
          <h2 className="section-title">
            Projects that <span className="gradient-text">ship value</span>
          </h2>
          <p className="text-white/70 max-w-xl">
            A curated set of backend and full-stack systems I've designed,
            shipped, and scaled in production.
          </p>
        </div>
        <a
          href="https://github.com/Spralipta783"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost text-sm !py-2"
        >
          <Github size={16} /> More on GitHub
        </a>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 6) * 0.06 }}
            className={`card overflow-hidden group ${p.featured ? "lg:first:col-span-1" : ""}`}
          >
            <div className={`h-32 rounded-xl relative mb-5 bg-gradient-to-br ${p.gradient} overflow-hidden`}>
              <div className="absolute inset-0 bg-grid opacity-40" />
              {p.featured && (
                <span className="absolute top-3 right-3 text-[10px] uppercase tracking-widest text-white/90 bg-white/10 backdrop-blur-sm border border-white/20 px-2 py-0.5 rounded-full">
                  Featured
                </span>
              )}
              <div className="absolute bottom-3 left-4 text-[11px] uppercase tracking-widest text-white/80">
                {p.impact}
              </div>
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold leading-snug">
                {p.title}
              </h3>
              <ArrowUpRight
                size={18}
                className="text-white/40 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0"
              />
            </div>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">{p.desc}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

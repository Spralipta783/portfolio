export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-10">
      <div className="container-x py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-white/50">
          © {new Date().getFullYear()} Pralipta Swain. Crafted with care.
        </div>
        <div className="text-xs text-white/40">
          Built with Next.js · Tailwind CSS · Framer Motion
        </div>
      </div>
    </footer>
  );
}

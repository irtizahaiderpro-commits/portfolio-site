/* RISAVO Marquee Ticker — scrolling metrics/keywords strip */
import { motion } from "framer-motion";

const items = [
  "SEO", "•", "Google Ads", "•", "Meta Ads", "•", "Local SEO", "•",
  "1.6M+ Impressions", "•", "750% Growth", "•", "496% Users", "•",
  "PPC", "•", "Social Media", "•", "Content Strategy", "•",
  "Technical SEO", "•", "Conversion Optimisation", "•",
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4 border-y border-white/5 bg-[#0A0B0F]">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0B0F] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0B0F] to-transparent z-10 pointer-events-none" />

      <motion.div
        animate={{ x: [0, "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex items-center gap-6 whitespace-nowrap"
        style={{ width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={
              item === "•"
                ? "text-[#8B7CF6] text-xs"
                : "font-mono-label text-xs tracking-widest uppercase text-[#8A8A9A] hover:text-[#F5F0E8] transition-colors"
            }
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

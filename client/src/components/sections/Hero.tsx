/* RISAVO Hero Section — Full-bleed dark, cinematic text reveal, metric tickers */
import { motion } from "framer-motion";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC/risavo_hero_bg_b9ba5aaf.jpg";

const words1 = ["Results-Driven", "Digital"];
const words2 = ["Marketing", "That", "Moves"];
const words3 = ["The", "Needle."];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.4 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
      transition: { duration: 0.6 },
  },
};

const stats = [
  { value: "1.6M+", label: "Impressions Delivered" },
  { value: "750%", label: "Local Visibility Increase" },
  { value: "496%", label: "User Growth Achieved" },
  { value: "7", label: "Industries Served" },
];

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0F]/60 via-[#0A0B0F]/30 to-[#0A0B0F]" />
      {/* Left vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0F]/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container pt-32 md:pt-48 lg:pt-56 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-[#8B7CF6]" />
            <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
              Digital Marketing Agency
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.0] tracking-tight">
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
                {words1.map((word) => (
                  <motion.span key={word} variants={wordVariants} className="inline-block">
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
                {words2.map((word) => (
                  <motion.span key={word} variants={wordVariants} className="inline-block text-[#8B7CF6]">
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {words3.map((word) => (
                  <motion.span key={word} variants={wordVariants} className="inline-block">
                    {word}
                  </motion.span>
                ))}
              </div>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-[#8A8A9A] max-w-xl leading-relaxed mb-10 font-['DM_Sans']"
          >
            We build SEO, PPC, and Social Media strategies on data and deliver them with precision.
            Every campaign is engineered to produce measurable, scalable growth for your business.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => handleScroll("#work")}
              className="px-8 py-3.5 bg-[#8B7CF6] text-white font-semibold font-['DM_Sans'] text-sm rounded-sm hover:bg-[#7B6CE6] transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,124,246,0.4)]"
            >
              View My Work
            </button>
            <button
              onClick={() => handleScroll("#contact")}
              className="px-8 py-3.5 border border-white/20 text-[#F5F0E8] font-semibold font-['DM_Sans'] text-sm rounded-sm hover:border-[#8B7CF6]/60 hover:text-[#8B7CF6] transition-all duration-300"
            >
              Start a Project
            </button>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7, ease: "easeOut" }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#0A0B0F]/80 backdrop-blur-sm px-6 py-5 group hover:bg-[#8B7CF6]/10 transition-colors duration-300"
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-[#C9A96E] mb-1">
                {stat.value}
              </div>
              <div className="font-mono-label text-xs text-[#8A8A9A] tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#8B7CF6] to-transparent"
        />
      </motion.div>
    </section>
  );
}

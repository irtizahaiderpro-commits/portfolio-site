/* RISAVO Industries Section — 7 industries with icons */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const industries = [
  {
    name: "Education",
    description: "International student recruitment & awareness campaigns",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 5L5 12v8c0 8 15 10 15 10s15-2 15-10v-8L20 5z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 18v8" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 22h12" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Retail",
    description: "E-commerce & local retail visibility growth",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 10h24l-2 18H10L8 10z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 14v8M20 14v8M26 14v8" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="32" r="2" stroke="#8B7CF6" strokeWidth="1.5"/>
        <circle cx="28" cy="32" r="2" stroke="#8B7CF6" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    name: "HVAC",
    description: "Technical SEO & Google Ads for contractors",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="8" y="12" width="24" height="16" rx="2" stroke="#8B7CF6" strokeWidth="1.5"/>
        <path d="M12 12v-2M20 12v-2M28 12v-2" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 20h12" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Plumbing",
    description: "Local SEO & Google Maps domination",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M12 8h16v18H12V8z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 26v4M24 26v4" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="12" r="1.5" fill="#8B7CF6"/>
        <circle cx="26" cy="12" r="1.5" fill="#8B7CF6"/>
      </svg>
    ),
  },
  {
    name: "Lab Services",
    description: "Technical SEO for niche B2B services",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M14 10h12v18H14V10z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 10V8M22 10V8" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 28h12" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18" cy="16" r="1.5" fill="#8B7CF6"/>
        <circle cx="22" cy="20" r="1.5" fill="#8B7CF6"/>
      </svg>
    ),
  },
  {
    name: "Hospitality",
    description: "On-page SEO & content strategy for F&B",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M10 14h20v14H10V14z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 14V10c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v4" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 20v6" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Fashion",
    description: "Google Ads & Meta Ads for e-commerce",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M12 12L16 8h8l4 4" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 12h12v16H14V12z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 28v2M22 28v2" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Industries() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      } as any,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-28 bg-[#0A0B0F]">
      <div className="container">
        {/* Header */}
        <AnimateOnScroll direction="up">
          <div className="flex items-start gap-6 mb-16">
            <div className="hidden md:block pt-2">
              <span className="section-number">04</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  Industries
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F0E8] mb-4">
                Industries We<br />
                <span className="text-[#8B7CF6]">Serve</span>
              </h2>
              <p className="text-[#8A8A9A] text-lg max-w-xl font-['DM_Sans']">
                Seven diverse sectors. Seven proven track records. If your industry is here, we know how to grow it.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Industries Grid */}
        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              className="group bg-[#0A0B0F] p-6 hover:bg-[#0D0E14] transition-all duration-300 cursor-pointer relative overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -4 } as any}
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B7CF6]/0 to-[#8B7CF6]/0 group-hover:from-[#8B7CF6]/10 group-hover:to-[#8B7CF6]/5 transition-all duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-5 p-3 w-fit rounded-sm bg-[#8B7CF6]/10 border border-[#8B7CF6]/20 group-hover:bg-[#8B7CF6]/20 group-hover:border-[#8B7CF6]/40 transition-all duration-300">
                  {industry.icon}
                </div>

                {/* Name */}
                <h3 className="font-display text-lg font-bold text-[#F5F0E8] mb-2 group-hover:text-[#8B7CF6] transition-colors duration-300">
                  {industry.name}
                </h3>

                {/* Description */}
                <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans']">
                  {industry.description}
                </p>
              </div>

              {/* Border highlight on hover */}
              <div className="absolute inset-0 border border-[#8B7CF6]/0 group-hover:border-[#8B7CF6]/30 transition-all duration-300 pointer-events-none rounded-sm" />
            </motion.div>
          ))}
          {/* CTA Card */}
          <motion.div
            className="group bg-[#0A0B0F] p-6 hover:bg-[#8B7CF6]/10 transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[200px]"
            variants={itemVariants}
            whileHover={{ y: -4 } as any}
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B7CF6]/0 to-[#8B7CF6]/0 group-hover:from-[#8B7CF6]/10 group-hover:to-[#8B7CF6]/5 transition-all duration-300 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              {/* Icon */}
              <div className="p-3 rounded-sm bg-[#8B7CF6]/10 border border-[#8B7CF6]/20 group-hover:bg-[#8B7CF6]/20 group-hover:border-[#8B7CF6]/40 transition-all duration-300">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="14" stroke="#8B7CF6" strokeWidth="1.5"/>
                  <path d="M20 16v4M20 26h.01" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Text */}
              <h3 className="font-display text-lg font-bold text-[#F5F0E8] group-hover:text-[#8B7CF6] transition-colors duration-300">
                Can't find your industry?
              </h3>
              <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans']">
                We work across diverse sectors. Contact us to discuss your specific needs.
              </p>
              <a
                href="#contact"
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#8B7CF6]/20 text-[#8B7CF6] text-xs font-semibold rounded-sm hover:bg-[#8B7CF6] hover:text-white transition-all duration-300"
              >
                Get in Touch
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M8 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Border highlight on hover */}
            <div className="absolute inset-0 border border-[#8B7CF6]/0 group-hover:border-[#8B7CF6]/30 transition-all duration-300 pointer-events-none rounded-sm" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

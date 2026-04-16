/* RISAVO Process Section — Cinematic step-by-step reveal */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PROCESS_VISUAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC/risavo_process_visual_b9eb7d27.jpg";

const steps = [
  {
    number: "01",
    title: "Discovery & Goal Setting",
    description: "Deep-dive into your business, audience, and competitive landscape. Define clear, measurable objectives that align with your growth targets.",
    accent: "#8B7CF6",
  },
  {
    number: "02",
    title: "Strategy Development",
    description: "Build a data-driven roadmap tailored to your specific market. Channel selection, budget allocation, and KPI frameworks established before a single dollar is spent.",
    accent: "#C9A96E",
  },
  {
    number: "03",
    title: "Hands-On Execution",
    description: "Campaign setup, content creation, technical implementation — every element crafted with precision. No outsourcing, no shortcuts.",
    accent: "#8B7CF6",
  },
  {
    number: "04",
    title: "Tracking & Optimisation",
    description: "Continuous performance monitoring with weekly analysis. Data-driven adjustments that compound results over time and improve ROI month after month.",
    accent: "#C9A96E",
  },
  {
    number: "05",
    title: "Clear Communication",
    description: "Regular reporting in plain language. You always know exactly what's happening, what's working, and what's next — no jargon, no guesswork.",
    accent: "#8B7CF6",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-28 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0B0F] via-[#0D0E18] to-[#0A0B0F]" />

      <div className="relative z-10 container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Header + Visual */}
          <div>
            <AnimateOnScroll direction="left">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  How We Work
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-6">
                Our Process<br />
                <span className="text-[#8B7CF6]">Built Around Results</span>
              </h2>
              <p className="text-[#8A8A9A] text-lg leading-relaxed font-['DM_Sans'] mb-10">
                Every engagement follows a proven five-stage framework. We're structured enough to be reliable, flexible enough to adapt to your unique market.
              </p>
            </AnimateOnScroll>

            {/* Process Visual */}
            <AnimateOnScroll direction="left" delay={0.2}>
              <div className="relative rounded-sm overflow-hidden border border-white/8">
                <img
                  src={PROCESS_VISUAL}
                  alt="Process visualization"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">
                    Five-stage engagement framework
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right: Steps */}
          <div ref={ref} className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group relative flex gap-6 pb-8 last:pb-0"
              >
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-0 w-px bg-white/8 group-hover:bg-[#8B7CF6]/20 transition-colors duration-300" />
                )}

                {/* Number circle */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#8B7CF6]/50 transition-all duration-300 bg-[#0A0B0F] z-10">
                  <span className="font-mono-label text-xs text-[#8A8A9A] group-hover:text-[#8B7CF6] transition-colors duration-300">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="pt-1.5">
                  <h3 className="font-display text-lg font-bold text-[#F5F0E8] mb-2 group-hover:text-[#8B7CF6] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans']">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

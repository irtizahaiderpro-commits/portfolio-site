/* RISAVO ROI Calculator — Interactive micro-tool */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ROICalculator() {
  const [currentTraffic, setCurrentTraffic] = useState(1000);
  const [currentSpend, setCurrentSpend] = useState(500);

  // Conservative estimates based on case studies
  const trafficGrowthRate = 2.5; // 250% average growth
  const conversionImprovement = 1.8; // 80% improvement
  const roiMultiplier = 3.5; // 350% ROI on average

  const projectedTraffic = Math.round(currentTraffic * trafficGrowthRate);
  const projectedConversions = Math.round((projectedTraffic / 100) * conversionImprovement);
  const projectedRevenue = Math.round(projectedConversions * 150); // Avg order value
  const projectedROI = Math.round(((projectedRevenue - currentSpend * 3) / (currentSpend * 3)) * 100);

  return (
    <section className="py-28 bg-[#0A0B0F]">
      <div className="container">
        {/* Header */}
        <AnimateOnScroll direction="up">
          <div className="flex items-start gap-6 mb-16">
            <div className="hidden md:block pt-2">
              <span className="section-number">05</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  ROI Tool
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F0E8] mb-4">
                See Your Potential<br />
                <span className="text-[#8B7CF6]">ROI Growth</span>
              </h2>
              <p className="text-[#8A8A9A] text-lg max-w-xl font-['DM_Sans']">
                Based on our case study results, here's what we could potentially achieve for your business in 3 months.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Calculator Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <AnimateOnScroll direction="left">
            <div className="bg-gradient-to-br from-[#0D0E14] to-[#0A0B0F] border border-white/5 rounded-sm p-8">
              <h3 className="font-display text-2xl font-bold text-[#F5F0E8] mb-8">Your Current Metrics</h3>

              {/* Traffic Input */}
              <div className="mb-8">
                <label className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase mb-3 block">
                  Monthly Website Traffic
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="100"
                    max="50000"
                    step="100"
                    value={currentTraffic}
                    onChange={(e) => setCurrentTraffic(Number(e.target.value))}
                    className="flex-1 h-2 bg-[#8B7CF6]/20 rounded-full appearance-none cursor-pointer accent-[#8B7CF6]"
                  />
                  <input
                    type="number"
                    value={currentTraffic}
                    onChange={(e) => setCurrentTraffic(Number(e.target.value))}
                    className="w-24 px-3 py-2 bg-[#0A0B0F] border border-white/10 rounded-sm text-[#F5F0E8] font-['DM_Sans'] text-sm"
                  />
                </div>
                <p className="text-[#8A8A9A] text-xs mt-2">Range: 100 - 50,000 visits/month</p>
              </div>

              {/* Spend Input */}
              <div className="mb-8">
                <label className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase mb-3 block">
                  Monthly Marketing Spend
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="50"
                    value={currentSpend}
                    onChange={(e) => setCurrentSpend(Number(e.target.value))}
                    className="flex-1 h-2 bg-[#8B7CF6]/20 rounded-full appearance-none cursor-pointer accent-[#8B7CF6]"
                  />
                  <input
                    type="number"
                    value={currentSpend}
                    onChange={(e) => setCurrentSpend(Number(e.target.value))}
                    className="w-24 px-3 py-2 bg-[#0A0B0F] border border-white/10 rounded-sm text-[#F5F0E8] font-['DM_Sans'] text-sm"
                  />
                </div>
                <p className="text-[#8A8A9A] text-xs mt-2">Range: £100 - £10,000/month</p>
              </div>

              {/* Info Box */}
              <div className="bg-[#8B7CF6]/10 border border-[#8B7CF6]/20 rounded-sm p-4 mt-8">
                <p className="text-[#8A8A9A] text-xs leading-relaxed font-['DM_Sans']">
                  <span className="text-[#8B7CF6] font-semibold">📊 Based on real results:</span> These projections are conservative estimates from our 7 case studies. Your actual results may vary based on industry, competition, and current baseline.
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Results Section */}
          <AnimateOnScroll direction="right">
            <div className="bg-gradient-to-br from-[#8B7CF6]/10 to-[#8B7CF6]/5 border border-[#8B7CF6]/30 rounded-sm p-8">
              <h3 className="font-display text-2xl font-bold text-[#F5F0E8] mb-8">Projected 3-Month Results</h3>

              {/* Result Cards */}
              <div className="space-y-6">
                {/* Traffic */}
                <motion.div
                  key={`traffic-${currentTraffic}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#0A0B0F] border border-white/10 rounded-sm p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">
                      Projected Traffic
                    </span>
                    <span className="text-[#C9A96E] text-xs font-semibold">
                      +{Math.round(((projectedTraffic - currentTraffic) / currentTraffic) * 100)}%
                    </span>
                  </div>
                  <div className="font-display text-3xl font-bold text-[#8B7CF6]">
                    {projectedTraffic.toLocaleString()}
                  </div>
                  <p className="text-[#8A8A9A] text-xs mt-2">monthly visits</p>
                </motion.div>

                {/* Conversions */}
                <motion.div
                  key={`conversions-${currentTraffic}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="bg-[#0A0B0F] border border-white/10 rounded-sm p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">
                      Projected Conversions
                    </span>
                    <span className="text-[#C9A96E] text-xs font-semibold">
                      +{Math.round(((projectedConversions - (currentTraffic / 100)) / (currentTraffic / 100)) * 100)}%
                    </span>
                  </div>
                  <div className="font-display text-3xl font-bold text-[#8B7CF6]">
                    {projectedConversions}
                  </div>
                  <p className="text-[#8A8A9A] text-xs mt-2">estimated conversions</p>
                </motion.div>

                {/* Revenue */}
                <motion.div
                  key={`revenue-${currentTraffic}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="bg-[#0A0B0F] border border-white/10 rounded-sm p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">
                      Projected Revenue
                    </span>
                    <span className="text-[#C9A96E] text-xs font-semibold">
                      {projectedRevenue > currentSpend * 3 ? "✓ Profitable" : "⚠ Break-even"}
                    </span>
                  </div>
                  <div className="font-display text-3xl font-bold text-[#C9A96E]">
                    £{projectedRevenue.toLocaleString()}
                  </div>
                  <p className="text-[#8A8A9A] text-xs mt-2">from conversions (est. £150 AOV)</p>
                </motion.div>

                {/* ROI */}
                <motion.div
                  key={`roi-${currentTraffic}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  className="bg-gradient-to-br from-[#8B7CF6]/20 to-[#8B7CF6]/5 border border-[#8B7CF6]/40 rounded-sm p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase">
                      Projected ROI
                    </span>
                    <span className="text-[#8B7CF6] text-xs font-semibold">
                      {projectedROI > 0 ? "🚀" : "📊"}
                    </span>
                  </div>
                  <div className="font-display text-3xl font-bold text-[#8B7CF6]">
                    {projectedROI > 0 ? "+" : ""}{projectedROI}%
                  </div>
                  <p className="text-[#8A8A9A] text-xs mt-2">return on investment</p>
                </motion.div>
              </div>

              {/* CTA */}
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full px-6 py-3 bg-[#8B7CF6] text-white font-['DM_Sans'] font-semibold rounded-sm hover:bg-[#7A6BE5] transition-colors duration-300 inline-block text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Let's Discuss Your Strategy
              </motion.a>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

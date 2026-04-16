/* RISAVO Work Section — Project cards with modal detail view */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useCountUp } from "@/hooks/useCountUp";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X } from "lucide-react";
import { useRef, useState } from "react";

const BASE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC";

interface Project {
  id: number;
  title: string;
  industry: string;
  tag: string;
  coverUrl: string;
  detailUrl: string;
  goal: string;
  how: string;
  metrics: { value: string; numericValue: number; suffix: string; label: string }[];
  summary: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Lead Generation for Saudi Education Campaign",
    industry: "Education — International Recruitment",
    tag: "Google Ads · Social Media",
    coverUrl: `${BASE}/p1_75eb1e0e.png`,
    detailUrl: `${BASE}/p1a_9a85356b.png`,
    goal: "Generate awareness and quality leads for studying in Australia via Arabic-focused digital campaigns targeting Saudi students and parents.",
    how: "Bilingual digital strategy with Arabic ad campaigns tailored to the Saudi audience. Keyword research, localised ad copy, campaign setup, and continuous optimisation.",
    metrics: [
      { value: "1.6M+", numericValue: 1600000, suffix: "+", label: "Impressions" },
      { value: "2,100+", numericValue: 2100, suffix: "+", label: "Conversions" },
    ],
    summary: "Boosted search visibility, doubled organic traffic, and generated thousands of targeted clicks through precision-targeted Google Ads.",
  },
  {
    id: 2,
    title: "Boosting Local Visibility in Singapore",
    industry: "Home Décor & Furnishings Retail",
    tag: "Local SEO · Google Business Profile",
    coverUrl: `${BASE}/p2_10b3bf8d.png`,
    detailUrl: `${BASE}/p2a_7367eb0b.png`,
    goal: "Three physical stores with poor local search visibility. Improve Google local listings presence to convert visibility into customer visits and sales.",
    how: "SEO, Local SEO, Google Business Profile (GBP) optimization, and consistent local citation building across all three locations.",
    metrics: [
      { value: "750%", numericValue: 750, suffix: "%", label: "Website Clicks Increased" },
      { value: "650%", numericValue: 650, suffix: "%", label: "Impressions Increased" },
    ],
    summary: "Secured top 3 keyword rankings and dramatically boosted local customer reach within just 3 months of implementation.",
  },
  {
    id: 3,
    title: "SEO & Google Ads for Australia's Leading HVAC Company",
    industry: "HVAC Contractors",
    tag: "SEO · Google Ads",
    coverUrl: `${BASE}/p3_2e210957.png`,
    detailUrl: `${BASE}/p3a_e57543a5.png`,
    goal: "Build organic search visibility from scratch and complement with paid Google Ads campaigns driving targeted traffic and conversions.",
    how: "Comprehensive SEO strategy including keyword research and site optimization, plus Google Ads campaign setup and ongoing management to maximize ROI.",
    metrics: [
      { value: "1,300+", numericValue: 1300, suffix: "+", label: "Indexed Keywords" },
      { value: "1,470", numericValue: 1470, suffix: "", label: "Google Ads Conversions" },
    ],
    summary: "Significant organic growth while paid campaigns drove thousands of clicks and strong conversion rates within 5 months.",
  },
  {
    id: 4,
    title: "Local SEO for Australian Plumbing Business",
    industry: "Local Plumbing & Home Maintenance",
    tag: "Local SEO · Google Maps",
    coverUrl: `${BASE}/p4_6e970e8d.png`,
    detailUrl: `${BASE}/p4a_7da15a27.png`,
    goal: "Enhance local search rankings and visibility on Google Maps, increase local customer inquiries and calls across multiple suburbs.",
    how: "Google Business Profile optimization, consistent NAP citations across local directories, and geo-targeted local SEO strategies.",
    metrics: [
      { value: "#1–#2", numericValue: 1, suffix: "", label: "Google Maps Rankings" },
      { value: "Multi-suburb", numericValue: 100, suffix: "%", label: "Coverage Achieved" },
    ],
    summary: "Achieved top 1–2 Google Maps rankings across all target suburbs, significantly improving local search visibility and customer engagement.",
  },
  {
    id: 5,
    title: "SEO Visibility for a US Water Testing Lab",
    industry: "Environmental Testing & Laboratory Services",
    tag: "Technical SEO · Content Strategy",
    coverUrl: `${BASE}/p5_6a731dcc.png`,
    detailUrl: `${BASE}/p5a_51d7dddc.png`,
    goal: "Build organic search presence for a water testing lab in the United States in a niche but competitive industry.",
    how: "Technical SEO optimization, keyword strategy development, and content planning to drive search impressions and generate initial organic traffic.",
    metrics: [
      { value: "1,100%", numericValue: 1100, suffix: "%", label: "Impressions Increased" },
      { value: "0 → 15", numericValue: 15, suffix: "", label: "Initial Organic Clicks" },
    ],
    summary: "Successfully increased impressions and generated the lab's first organic clicks, laying a solid SEO foundation for scalable future growth.",
  },
  {
    id: 6,
    title: "Incremental SEO Growth for a Saudi Coffee Brand",
    industry: "Hospitality",
    tag: "On-Page SEO · Content",
    coverUrl: `${BASE}/p6_863d6580.png`,
    detailUrl: `${BASE}/p6a_638a81d2.png`,
    goal: "Improve on-page SEO and organic search traffic for a newly launched Saudi coffee brand website.",
    how: "Meta tag optimization, content structuring, and internal linking improvements to boost organic visibility and engagement.",
    metrics: [
      { value: "100%", numericValue: 100, suffix: "%", label: "Clicks Increased" },
      { value: "200%", numericValue: 200, suffix: "%", label: "Impressions Increased" },
    ],
    summary: "Doubled clicks and tripled impressions in a short period, showing strong early-stage SEO traction.",
  },
  {
    id: 7,
    title: "496% Growth for a US Women's Stiletto Brand",
    industry: "Fashion & Retail",
    tag: "Google Ads · Meta Ads",
    coverUrl: `${BASE}/p7_cb69f4e9.png`,
    detailUrl: `${BASE}/p7a_10417916.png`,
    goal: "Increase website traffic, user engagement, and new customer acquisition for a fashion-forward stiletto brand in the USA.",
    how: "Setup, management, and optimization of Google Ads and Meta Ads campaigns with audience-specific creatives, precision targeting, and ongoing performance optimization.",
    metrics: [
      { value: "496%", numericValue: 496, suffix: "%", label: "Active Users Increased" },
      { value: "499%", numericValue: 499, suffix: "%", label: "New Users Increased" },
    ],
    summary: "Achieved exponential growth in new users and on-site engagement metrics, significantly enhancing the brand's online presence within a short campaign period.",
  },
];

function MetricCounter({ value, numericValue, suffix, label, isVisible }: {
  value: string; numericValue: number; suffix: string; label: string; isVisible: boolean;
}) {
  const count = useCountUp(numericValue, 1800, isVisible);
  const isSpecial = value.includes("→") || value.includes("#") || value.includes("Multi");

  return (
    <div>
      <div className="font-display text-2xl font-bold text-[#C9A96E] mb-1">
        {isSpecial ? value : `${count.toLocaleString()}${suffix}`}
      </div>
      <div className="font-mono-label text-xs text-[#8A8A9A] tracking-wide uppercase">{label}</div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0D0E14] border border-white/10 rounded-sm"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/5 hover:bg-white/10 rounded-sm transition-colors"
          >
            <X size={18} className="text-[#8A8A9A]" />
          </button>

          {/* Detail Image */}
          <div className="relative h-56 md:h-72 overflow-hidden">
            <img
              src={project.detailUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E14] via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="p-8">
            <span className="font-mono-label text-xs text-[#8B7CF6] tracking-widest uppercase mb-2 block">
              {project.tag}
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F5F0E8] mb-2">
              {project.title}
            </h3>
            <p className="font-mono-label text-xs text-[#8A8A9A] mb-8">{project.industry}</p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-mono-label text-xs text-[#8B7CF6] tracking-widest uppercase mb-3">Goal</h4>
                <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans']">{project.goal}</p>
              </div>
              <div>
                <h4 className="font-mono-label text-xs text-[#8B7CF6] tracking-widest uppercase mb-3">How I Helped</h4>
                <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans']">{project.how}</p>
              </div>
            </div>

            {/* Metrics */}
            <div ref={ref} className="grid grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden mb-6">
              {project.metrics.map((m, i) => (
                <div key={i} className="bg-[#0A0B0F] px-6 py-5 text-center">
                  <MetricCounter {...m} isVisible={isInView} />
                </div>
              ))}
            </div>

            <p className="text-[#8A8A9A] text-sm leading-relaxed font-['DM_Sans'] italic border-l-2 border-[#8B7CF6]/40 pl-4">
              {project.summary}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) {
  return (
    <AnimateOnScroll direction="up" delay={index * 0.07}>
      <div
        className="group relative bg-[#0A0B0F] overflow-hidden cursor-pointer h-full flex flex-col"
        onClick={onClick}
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden flex-shrink-0">
          <img
            src={project.coverUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F] via-[#0A0B0F]/40 to-transparent" />
          {/* Tag */}
          <div className="absolute top-4 left-4">
            <span className="px-2.5 py-1 text-xs font-['DM_Mono'] bg-black/60 backdrop-blur-sm border border-white/10 text-[#8A8A9A] rounded-sm">
              {project.tag}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <p className="font-mono-label text-xs text-[#8A8A9A] mb-2 tracking-wide">{project.industry}</p>
          <h3 className="font-display text-lg font-bold text-[#F5F0E8] mb-4 leading-tight group-hover:text-[#8B7CF6] transition-colors duration-300 flex-1">
            {project.title}
          </h3>

          {/* Key Metrics */}
          <div className="flex gap-6 mt-auto">
            {project.metrics.slice(0, 2).map((m, idx) => (
              <div key={idx}>
                <div className="font-display text-xl font-bold text-[#C9A96E]">{m.value}</div>
                <div className="font-mono-label text-xs text-[#8A8A9A] tracking-wide">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 border border-[#8B7CF6]/0 group-hover:border-[#8B7CF6]/30 transition-all duration-300 pointer-events-none" />
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full bg-[#8B7CF6]/20 border border-[#8B7CF6]/40 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </AnimateOnScroll>
  );
}

export default function Work() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-28 bg-[#0A0B0F]">
      <div className="container">
        {/* Header */}
        <AnimateOnScroll direction="up">
          <div className="flex items-start gap-6 mb-16">
            <div className="hidden md:block pt-2">
              <span className="section-number">03</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  Case Studies
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F0E8] mb-4">
                Our Work<br />
                <span className="text-[#8B7CF6]">Speaks in Numbers</span>
              </h2>
              <p className="text-[#8A8A9A] text-lg max-w-xl font-['DM_Sans']">
                Seven client campaigns across diverse industries. Each one built around a clear objective and measured by results that matter. This is what we deliver.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Projects Grid — 3 cols, 7 cards + 1 CTA card = 8 (fills 3-col grid) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}

          {/* 8th card — CTA */}
          <AnimateOnScroll direction="up" delay={0.56}>
            <div
              className="group relative bg-[#0A0B0F] overflow-hidden cursor-pointer h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#8B7CF6]/10 to-[#8B7CF6]/5"
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="w-12 h-12 rounded-full border border-[#8B7CF6]/40 flex items-center justify-center mb-4 group-hover:bg-[#8B7CF6]/20 transition-all duration-300">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M4 11h14M11 4l7 7-7 7" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-[#F5F0E8] mb-2 group-hover:text-[#8B7CF6] transition-colors duration-300">
                Your Project Next?
              </h3>
              <p className="text-[#8A8A9A] text-xs font-['DM_Sans'] leading-relaxed mb-4">
                Let's build a campaign that delivers results as compelling as these.
              </p>
              <span className="px-4 py-2 border border-[#8B7CF6]/50 text-[#8B7CF6] text-xs font-['DM_Sans'] font-medium rounded-sm group-hover:bg-[#8B7CF6] group-hover:text-white transition-all duration-300">
                Start a Conversation
              </span>
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

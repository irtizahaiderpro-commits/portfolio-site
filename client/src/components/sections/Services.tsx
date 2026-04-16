/* RISAVO Services Section — Dark luxury, editorial, asymmetric layout */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SERVICES_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC/risavo_services_bg_ec9d1241.jpg";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    subtitle: "Web",
    description:
      "Custom websites built to look professional, communicate clearly, and turn visitors into enquiries or customers. We build to a premium standard that reflects your business accurately and performs in practice.",
    skills: ["Business Websites", "Landing Pages", "Corporate Websites", "Custom Web Platforms", "Booking Websites", "Portfolio Websites", "Website Redesign", "Website Maintenance"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="6" width="26" height="20" rx="2" stroke="#8B7CF6" strokeWidth="1.5"/>
        <path d="M3 11h26" stroke="#8B7CF6" strokeWidth="1.5"/>
        <circle cx="7" cy="8.5" r="1" fill="#C9A96E"/>
        <circle cx="11" cy="8.5" r="1" fill="#C9A96E"/>
        <path d="M9 17l3 3-3 3M15 23h5" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Ecommerce",
    subtitle: "Ecommerce",
    description:
      "Online stores designed for smoother browsing, stronger trust, and better checkout performance. From Shopify to WooCommerce, we focus on conversion-led design and product page clarity.",
    skills: ["Shopify Stores", "WooCommerce Stores", "Ecommerce Redesign", "Product Page Optimisation", "Checkout Improvements", "Custom Ecommerce Features", "Catalog Setup", "Payment & Shipping Integration"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 6h3l3 14h14l3-10H10" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="26" r="2" fill="#C9A96E"/>
        <circle cx="22" cy="26" r="2" fill="#C9A96E"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "SEO",
    subtitle: "Search Engine Optimisation",
    description:
      "Search-focused work that improves visibility, strengthens rankings, and helps the right customers find the business — covering technical health, on-page quality, content structure, and local visibility.",
    skills: ["Technical SEO", "On-Page SEO", "Local SEO", "Ecommerce SEO", "SEO Audits", "Content Strategy", "Keyword Research", "Ongoing SEO Growth"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="14" cy="14" r="9" stroke="#8B7CF6" strokeWidth="1.5"/>
        <path d="M21 21L28 28" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 14h8M14 10v8" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Paid Marketing",
    subtitle: "PPC / Paid Media",
    description:
      "Performance campaigns built to generate leads, sales, and measurable returns without wasting ad spend — covering Google Ads, Meta Ads, creative, landing page alignment, and ongoing optimisation.",
    skills: ["Google Ads", "Meta Ads", "Lead Generation Campaigns", "Performance Campaigns", "Remarketing", "Landing Page Optimisation", "Conversion Tracking Setup", "Reporting & Optimisation"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 24L12 16L18 20L28 8" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="28" cy="8" r="2.5" fill="#C9A96E"/>
        <path d="M4 28h24" stroke="#8B7CF6" strokeWidth="1" strokeOpacity="0.4"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Branding",
    subtitle: "Brand Identity",
    description:
      "Brand identity work that helps businesses look more credible, more consistent, and easier to remember — from logo design to full visual systems and marketing collateral.",
    skills: ["Brand Identity", "Logo Design", "Visual Systems", "Social Media Creative", "Marketing Collateral", "Pitch Deck Design", "Rebranding", "Brand Guidelines"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L20 12H28L22 18L24 26L16 22L8 26L10 18L4 12H12L16 4Z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="16" cy="16" r="3" fill="#C9A96E"/>
      </svg>
    ),
  },
  {
    number: "06",
    title: "Mobile App Development",
    subtitle: "App Dev",
    description:
      "App design and development for businesses launching new products or improving customer experience — from initial concept and UI/UX through to build and launch.",
    skills: ["MVP Apps", "Business Apps", "Booking Apps", "Ecommerce Apps", "App UI/UX", "App Prototyping", "Cross-Platform Apps", "App Support & Improvements"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="9" y="2" width="14" height="28" rx="3" stroke="#8B7CF6" strokeWidth="1.5"/>
        <path d="M9 7h14M9 25h14" stroke="#8B7CF6" strokeWidth="1" strokeOpacity="0.5"/>
        <circle cx="16" cy="27.5" r="1" fill="#C9A96E"/>
      </svg>
    ),
  },
  {
    number: "07",
    title: "Growth Support",
    subtitle: "Ongoing Support",
    description:
      "Ongoing technical and performance support to improve websites, funnels, and digital systems over time — covering maintenance, speed optimisation, analytics, CRM integration, and conversion improvements.",
    skills: ["Website Maintenance", "Speed Optimisation", "Analytics & Tracking", "CRM/Form Integration", "Funnel Improvements", "Conversion Improvements", "Monthly Support", "Technical Fixes"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 4l6 4-4 6" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 16l3 3 5-5" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "08",
    title: "AI Automation & Solutions",
    subtitle: "AI & Automation",
    description:
      "Custom AI bots, intelligent agents, and workflow automation designed to streamline operations, enhance customer engagement, and drive efficiency. From chatbots to predictive analytics, we build AI solutions tailored to your business needs.",
    skills: ["AI Chatbots", "Intelligent Agents", "Workflow Automation", "Predictive Analytics", "Natural Language Processing", "Custom AI Integration", "Process Optimization", "AI Consulting"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="#8B7CF6" strokeWidth="1.5"/>
        <path d="M16 10v12M10 16h12" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="2" fill="#C9A96E"/>
        <circle cx="22" cy="10" r="1.5" fill="#C9A96E"/>
        <circle cx="10" cy="22" r="1.5" fill="#C9A96E"/>
      </svg>
    ),
  },
  {
    number: "09",
    title: "Content & Creative Production",
    subtitle: "Content & Design",
    description:
      "High-impact content creation and creative production that captures attention and drives engagement. From compelling copywriting and video production to graphic design and brand storytelling, we craft content that resonates with your audience.",
    skills: ["Copywriting & Content Strategy", "Video Production", "Graphic Design", "Brand Storytelling", "Social Media Content", "Email Campaigns", "Photography", "Creative Direction"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 6h24v20H4V6z" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 10h24M8 14l6 4 8-6 6 4" stroke="#8B7CF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="8" r="1.5" fill="#C9A96E"/>
      </svg>
    ),
  },
];

const tools = [
  "Google Analytics", "Google Search Console", "SEMrush", "Ahrefs",
  "Google Ads Manager", "Facebook Ads Manager", "Shopify", "WooCommerce",
  "WordPress", "Webflow", "Figma", "React Native",
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-16 md:py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${SERVICES_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0F] via-transparent to-[#0A0B0F]" />

      <div className="relative z-10 container">
        {/* Section Header */}
        <AnimateOnScroll direction="up">
          <div className="flex flex-col md:flex-row items-start gap-6 mb-12 md:mb-20">
            <div className="hidden md:block pt-2 shrink-0">
              <span className="section-number">02</span>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  What We Do
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl lg:text-6xl font-bold text-[#F5F0E8] mb-4">
                Services Built for<br />
                <span className="text-[#8B7CF6]">Measurable Growth</span>
              </h2>
              <p className="text-[#8A8A9A] text-base md:text-lg max-w-xl font-['DM_Sans']">
                From web design and ecommerce to SEO, paid marketing, branding, and app development — every service is built to deliver real, measurable results for your business.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-sm overflow-hidden mb-8">
          {services.map((service, i) => (
            <AnimateOnScroll key={i} direction="up" delay={i * 0.08}>
              <div className="bg-[#0A0B0F] p-6 md:p-8 h-full group hover:bg-[#8B7CF6]/5 transition-all duration-500 border-r border-white/5 last:border-r-0 flex flex-col">
                {/* Icon + Number */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-white/5 rounded-sm group-hover:bg-[#8B7CF6]/15 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <span className="font-mono-label text-4xl font-light text-white/5 group-hover:text-[#8B7CF6]/20 transition-colors duration-300">
                    {service.number}
                  </span>
                </div>

                {/* Label */}
                <span className="font-mono-label text-xs text-[#8B7CF6] tracking-widest uppercase mb-2">
                  {service.subtitle}
                </span>

                {/* Title */}
                <h3 className="font-display text-lg md:text-xl font-bold text-[#F5F0E8] mb-3 leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#8A8A9A] text-xs md:text-sm leading-relaxed mb-6 font-['DM_Sans'] flex-1">
                  {service.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-['DM_Mono'] text-[#8A8A9A] border border-white/8 rounded-sm group-hover:border-[#8B7CF6]/30 group-hover:text-[#8B7CF6]/80 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Can't find CTA */}
        <AnimateOnScroll direction="up">
          <div className="border border-white/8 rounded-sm bg-white/2 hover:bg-[#8B7CF6]/5 hover:border-[#8B7CF6]/30 transition-all duration-500 p-6 md:p-8 mb-12 md:mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-sm shrink-0">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="10" stroke="#8B7CF6" strokeWidth="1.5"/>
                  <path d="M14 10v4M14 18h.01" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="font-display text-base md:text-lg font-semibold text-[#F5F0E8] leading-snug">
                  Can't find the service you're looking for?
                </p>
                <p className="text-[#8A8A9A] text-xs md:text-sm font-['DM_Sans'] mt-1">
                  We work across a wide range of digital disciplines. Get in touch and we'll let you know how we can help.
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#8B7CF6] text-white text-sm font-['DM_Sans'] font-medium rounded-sm hover:bg-[#7B6CE6] transition-colors duration-300 whitespace-nowrap"
            >
              Contact Us
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </AnimateOnScroll>

        {/* Tools Section */}
        <AnimateOnScroll direction="up">
          <div className="border-t border-white/5 pt-8 md:pt-12">
            <p className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase mb-6">
              Tools & Platforms
            </p>
            <div ref={ref} className="flex flex-wrap gap-3">
              {tools.map((tool, i) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="px-4 py-2 text-sm font-['DM_Sans'] text-[#8A8A9A] bg-white/3 border border-white/8 rounded-sm hover:border-[#8B7CF6]/40 hover:text-[#F5F0E8] transition-all duration-300 cursor-default"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

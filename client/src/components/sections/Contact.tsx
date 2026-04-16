/* RISAVO Contact / CTA Section — Dark luxury, diagonal light sweep background */
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion } from "framer-motion";
import { useState } from "react";

const CTA_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC/risavo_cta_bg_45d0afa2.jpg";

const contactLinks = [
  {
    label: "Email",
    value: "risavouk@gmail.com",
    href: "mailto:risavouk@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1.5" y="4" width="15" height="10" rx="1.5" stroke="#8B7CF6" strokeWidth="1.3"/>
        <path d="M1.5 6l7.5 5 7.5-5" stroke="#8B7CF6" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "07310 967189",
    href: "tel:+447310967189",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1.5C5.13 1.5 2 4.63 2 8.5S5.13 15.5 9 15.5s7-3.13 7-7-3.13-7-7-7z" stroke="#8B7CF6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 5v4l3 1.5" stroke="#8B7CF6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Liverpool, UK",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1.5c-2.76 0-5 2.24-5 5 0 3.5 5 9 5 9s5-5.5 5-9c0-2.76-2.24-5-5-5z" stroke="#8B7CF6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="6.5" r="1.5" stroke="#8B7CF6" strokeWidth="1.3"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${CTA_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B0F] via-transparent to-[#0A0B0F]" />

      <div className="relative z-10 container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div>
            <AnimateOnScroll direction="left">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#8B7CF6]" />
                <span className="font-mono-label text-xs tracking-widest text-[#8B7CF6] uppercase">
                  Get In Touch
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F0E8] mb-6">
                Ready to Grow<br />
                <span className="text-[#8B7CF6]">Your Business?</span>
              </h2>
              <p className="text-[#8A8A9A] text-lg leading-relaxed font-['DM_Sans'] mb-10">
                Whether you need SEO, paid media, or a full digital strategy — let's talk about your goals. We'll build a plan that delivers real, measurable results.
              </p>
            </AnimateOnScroll>

            {/* Contact Links */}
            <AnimateOnScroll direction="left" delay={0.15}>
              <div className="space-y-4">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 bg-white/5 border border-white/8 rounded-sm flex items-center justify-center group-hover:border-[#8B7CF6]/40 group-hover:bg-[#8B7CF6]/10 transition-all duration-300">
                      {link.icon}
                    </div>
                    <div>
                      <p className="font-mono-label text-xs text-[#8A8A9A] tracking-wide uppercase mb-0.5">{link.label}</p>
                      <p className="text-[#F5F0E8] text-sm font-['DM_Sans'] group-hover:text-[#8B7CF6] transition-colors duration-300">
                        {link.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </AnimateOnScroll>

            {/* Availability badge */}
            <AnimateOnScroll direction="left" delay={0.25}>
              <div className="mt-10 inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/3 border border-white/8 rounded-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono-label text-xs text-[#8A8A9A] tracking-wide">
                  Available for new projects
                </span>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right: Contact Form */}
          <AnimateOnScroll direction="right" delay={0.1}>
            <div className="bg-white/3 border border-white/8 rounded-sm p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-14 h-14 rounded-full bg-[#8B7CF6]/20 border border-[#8B7CF6]/40 flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12l5 5L19 7" stroke="#8B7CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F5F0E8] mb-2">Message Sent</h3>
                  <p className="text-[#8A8A9A] text-sm font-['DM_Sans']">
                    Thanks for reaching out. I'll be in touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F5F0E8] text-sm font-['DM_Sans'] placeholder-[#8A8A9A]/50 focus:outline-none focus:border-[#8B7CF6]/60 focus:bg-[#8B7CF6]/5 transition-all duration-300"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase block mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F5F0E8] text-sm font-['DM_Sans'] placeholder-[#8A8A9A]/50 focus:outline-none focus:border-[#8B7CF6]/60 focus:bg-[#8B7CF6]/5 transition-all duration-300"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-xs text-[#8A8A9A] tracking-widest uppercase block mb-2">
                      Tell Me About Your Project
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[#F5F0E8] text-sm font-['DM_Sans'] placeholder-[#8A8A9A]/50 focus:outline-none focus:border-[#8B7CF6]/60 focus:bg-[#8B7CF6]/5 transition-all duration-300 resize-none"
                      placeholder="I'm looking to improve my SEO / run Google Ads / grow on social media..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#8B7CF6] text-white font-semibold font-['DM_Sans'] text-sm rounded-sm hover:bg-[#7B6CE6] transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,124,246,0.4)]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}

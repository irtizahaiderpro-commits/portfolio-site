/* RISAVO Footer — Minimal dark, editorial */
const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663559651222/mkuTpV4fAYvTaTGi9G3NHC/risavo_logo_e668e917.png";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 py-8 md:py-10 bg-[#0A0B0F]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-6">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <img src={LOGO_URL} alt="RISAVO" className="h-24 md:h-30 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" />
          </a>

          {/* Nav */}
          <div className="flex items-center gap-6">
            {["#services", "#work", "#process", "#contact"].map((href) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                className="font-mono-label text-xs text-[#8A8A9A] hover:text-[#F5F0E8] tracking-widest uppercase transition-colors duration-200"
              >
                {href.replace("#", "")}
              </button>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono-label text-xs text-[#8A8A9A] tracking-wide">
            © {year} RISAVO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { navLinks, site } from "../config/site";
import BrandLogo from "./BrandLogo";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-shadow duration-300 bg-kb-navy-deep/95 backdrop-blur-xl border-b border-white/10 ${
        scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.35)]" : ""
      }`}
    >
      <div className="section-container flex items-center justify-between h-[76px]">
        <a href="#accueil" className="flex items-center shrink-0">
          <BrandLogo variant="header" />
        </a>

        <nav
          className={`${
            menuOpen
              ? "flex flex-col absolute top-[76px] left-0 right-0 bg-kb-navy-deep p-6 gap-5 border-t border-white/10 shadow-card"
              : "hidden"
          } lg:flex lg:flex-row lg:static lg:bg-transparent lg:p-0 lg:border-0 lg:shadow-none lg:items-center lg:gap-8`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-white/90 hover:text-kb-gold-light transition-colors relative group"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-kb-gold transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={site.phoneHref}
            className="hidden md:flex items-center gap-1.5 font-display font-semibold text-[15px] text-white transition-colors hover:text-kb-gold-light"
          >
            <PhoneSvg />
            {site.phone}
          </a>
          <a href="#contact" className="btn-gold !py-[11px] !px-[22px] !text-[15px] hidden sm:inline-flex">
            Démarrer
          </a>
          <button
            type="button"
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-[26px] h-0.5 bg-white" />
            ))}
          </button>
        </div>
      </div>
    </header>
  );
}

function PhoneSvg() {
  return (
    <svg className="w-[17px] h-[17px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

import type { MouseEvent } from "react";
import { navLinks, site } from "../config/site";
import BrandLogo from "./BrandLogo";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const navFooter = navLinks.filter((l) => l.href !== "#contact");

  const handleMentions = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert(
      "Mentions légales\n\nKB Agency\nSIRET : [à compléter]\nContact : kb.agency@outlook.com - 06 65 72 22 91\n\nHébergement du site : Cloudflare Pages.",
    );
  };

  return (
    <footer className="bg-kb-navy-deep text-white/70 py-14">
      <div className="section-container">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-12 pb-10 border-b border-white/10">
          <div>
            <div className="mb-5">
              <BrandLogo variant="footer" />
            </div>
            <p className="text-[15px] leading-relaxed max-w-[320px]">
              Votre présence numérique complète, clé en main. Site web, carte de visite, flyer et email
              professionnel pour les artisans, commerçants et indépendants partout en France.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display text-base font-semibold mb-5">Navigation</h4>
            <ul className="space-y-3">
              {navFooter.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[15px] hover:text-kb-gold-light transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display text-base font-semibold mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={site.phoneHref} className="text-[15px] hover:text-kb-gold-light transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="text-[15px] hover:text-kb-gold-light transition-colors">
                  {site.email}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[15px] hover:text-kb-gold-light transition-colors">
                  Demander un devis
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm">
          <p>© {year} KB Agency — Tous droits réservés.</p>
          <a href="#" onClick={handleMentions} className="hover:text-kb-gold-light transition-colors">
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  );
}

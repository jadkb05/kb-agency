import { heroPackItems, heroTrust, site } from "../config/site";
import { CheckIcon } from "./Icons";

export default function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-kb-navy-deep">
      {/* Visuel droit — zone libre pour KB Agency */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[55%] sm:w-[62%] lg:w-[56%] xl:w-[50%] max-w-[980px]"
        aria-hidden
      >
        <picture>
          <source srcSet="/hero-bg.webp" type="image/webp" />
          <img
            src="/hero-bg.png"
            alt=""
            width={1024}
            height={1024}
            decoding="async"
            className="h-full w-full object-cover object-[58%_42%] lg:object-[52%_40%] opacity-100"
          />
        </picture>
        {/* Fondu uniquement sur le bord gauche — ne pas masquer le logo KB Agency */}
        <div className="absolute inset-0 bg-gradient-to-r from-kb-navy-deep via-kb-navy-deep/40 to-transparent lg:via-kb-navy-deep/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-kb-navy-deep/40 via-transparent to-kb-navy-deep/15" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_0%_50%,rgba(199,154,60,0.07),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[55%] opacity-[0.04]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="section-container relative z-10 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="max-w-[580px] lg:max-w-[620px]">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-2 rounded-full font-display font-semibold text-[13px] text-white/90 mb-6">
            <span className="w-2 h-2 rounded-full bg-kb-gold animate-pulse-dot" />
            Offre de lancement — places limitées
          </div>

          <h1 className="font-display text-[clamp(34px,5vw,58px)] font-extrabold tracking-tight leading-[1.1] mb-5 text-white">
            Votre entreprise mérite une{" "}
            <span className="gold-text">présence en ligne</span> à la hauteur.
          </h1>

          <p className="text-[18px] sm:text-[19px] text-white/75 max-w-[520px] mb-9 leading-relaxed">
            Site web professionnel, carte de visite, flyer et email pro. On s'occupe de tout, de A à Z.
            Vous n'avez rien à gérer techniquement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#contact" className="btn-gold">
              Demander mon offre à {site.launchPrice}€
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] px-8 py-[15px] font-display font-semibold text-base border-2 border-white/70 text-white transition-all duration-300 hover:bg-white hover:text-kb-navy-deep whitespace-nowrap"
            >
              Découvrir
            </a>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-8 mb-10">
            {heroTrust.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-white/80">
                <CheckIcon className="w-5 h-5 text-kb-gold-light shrink-0" />
                {item}
              </div>
            ))}
          </div>

          {/* Carte prix sous le texte — ne cache plus le visuel KB Agency */}
          <div className="relative card p-6 sm:p-7 border-white/20 shadow-card-strong bg-white max-w-[520px]">
            <div className="absolute -top-3 right-5 bg-gold-gradient text-kb-navy-deep px-3.5 py-1 rounded-lg font-display font-bold text-xs shadow-gold">
              TOUT COMPRIS
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
              <div className="shrink-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-[48px] font-extrabold text-kb-navy leading-none">
                    {site.launchPrice}
                  </span>
                  <span className="font-display text-[28px] font-bold text-kb-gold">€</span>
                </div>
                <p className="text-sm text-kb-gray font-medium mt-1">Présence numérique complète</p>
              </div>
              <ul className="grid sm:grid-cols-1 gap-2 flex-1">
                {heroPackItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[13px] font-medium text-kb-navy">
                    <CheckIcon className="w-4 h-4 text-kb-gold shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

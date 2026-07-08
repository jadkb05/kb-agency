import { offerExcluded, offerIncluded, site } from "../config/site";
import { useReveal } from "../hooks/useReveal";
import { CheckIcon } from "./Icons";

export default function OfferSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="offre" className="py-24 sm:py-[100px] bg-navy-gradient text-white relative overflow-hidden reveal" ref={ref}>
      <div className="absolute -top-24 -right-24 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(199,154,60,0.15),transparent_70%)]" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label text-kb-gold-light">L'offre de lancement</span>
          <h2 className="section-title text-white">Un prix transparent, sans surprise</h2>
          <p className="section-subtitle mx-auto text-white/70">
            Tout est réuni dans une seule offre claire. Le prix affiché est le prix final.
          </p>
        </div>

        <div className="max-w-[900px] mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 pb-9 mb-9 border-b border-white/10">
            <div>
              <div className="font-display text-[72px] sm:text-[72px] font-extrabold leading-none">
                {site.launchPrice}
                <span className="text-kb-gold-light text-[44px]">€</span>
              </div>
              <p className="text-white/60 mt-1.5">Tout compris — prestation complète</p>
            </div>
            <div className="bg-gold-gradient text-kb-navy-deep px-6 py-3.5 rounded-xl text-center max-w-[260px]">
              <strong className="block font-display text-[15px] font-bold mb-1">Tarif de lancement</strong>
              <span className="text-[13px] font-medium">Places limitées — le prix augmentera bientôt</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h4 className="flex items-center gap-2.5 text-kb-gold-light font-display font-semibold text-[15px] mb-5">
                <CheckIcon className="w-5 h-5" strokeWidth={2.5} />
                INCLUS DANS LES {site.launchPrice}€
              </h4>
              <ul className="space-y-3.5">
                {offerIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-white/85">
                    <CheckIcon className="w-[19px] h-[19px] text-kb-gold-light shrink-0 mt-0.5" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="flex items-center gap-2.5 text-white/60 font-display font-semibold text-[15px] mb-5">
                <PlusIcon />
                EN OPTION (À PART)
              </h4>
              <ul className="space-y-3.5">
                {offerExcluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-white/85">
                    <PlusIcon small />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 pt-8 border-t border-white/10 flex items-start gap-3.5 text-sm text-white/65">
            <CheckIcon className="w-[22px] h-[22px] text-kb-gold-light shrink-0 mt-0.5" />
            Le nom de domaine et l'hébergement sont à votre nom : vous restez 100% propriétaire et indépendant.
            KB Agency configure tout, sans prendre aucune commission sur ces services.
          </div>

          <div className="text-center mt-10">
            <a href="#contact" className="btn-gold">
              Je démarre mon projet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlusIcon({ small }: { small?: boolean }) {
  return (
    <svg
      className={`${small ? "w-[19px] h-[19px]" : "w-5 h-5"} text-white/40 shrink-0 mt-0.5`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  );
}

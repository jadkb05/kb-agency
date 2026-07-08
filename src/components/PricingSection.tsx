import { annualCosts } from "../config/site";
import { useReveal } from "../hooks/useReveal";
import { ShieldIcon } from "./Icons";

export default function PricingSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="py-24 sm:py-[100px] bg-kb-cream reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Transparence totale</span>
          <h2 className="section-title">Frais annuels côté client</h2>
          <p className="section-subtitle mx-auto">
            Payés directement par vous aux fournisseurs — KB Agency ne prend aucune commission.
          </p>
        </div>

        <div className="max-w-4xl mx-auto card overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-kb-navy text-white">
                  <th className="text-left px-6 py-4 font-semibold">Service</th>
                  <th className="text-left px-6 py-4 font-semibold hidden sm:table-cell">Fournisseur</th>
                  <th className="text-right px-6 py-4 font-semibold">Prix / an</th>
                </tr>
              </thead>
              <tbody>
                {annualCosts.map((row) => (
                  <tr key={row.service} className="border-t border-kb-border hover:bg-kb-cream/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-kb-navy">{row.service}</p>
                      <p className="text-xs text-kb-gray-light mt-0.5 sm:hidden">{row.provider}</p>
                      <p className="text-xs text-kb-gray mt-0.5">{row.note}</p>
                    </td>
                    <td className="px-6 py-4 text-kb-gray hidden sm:table-cell">{row.provider}</td>
                    <td className="px-6 py-4 text-right font-semibold text-kb-gold whitespace-nowrap">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto flex gap-4 p-6 rounded-2xl border border-kb-gold/30 bg-kb-gold/5">
          <ShieldIcon className="w-8 h-8 text-kb-gold shrink-0" />
          <div>
            <p className="font-display font-semibold text-kb-navy mb-1">Principe fondamental</p>
            <p className="text-sm text-kb-gray leading-relaxed">
              Vous possédez <strong className="text-kb-navy">vos propres comptes</strong> chez les fournisseurs.
              KB Agency configure tout pour vous, mais vous restez 100% propriétaire et indépendant.
            </p>
          </div>
        </div>

        <p className="text-center mt-10 font-display text-2xl font-bold text-kb-navy">
          Total annuel site : <span className="gold-text">~8 à 15 €</span>
          <span className="text-kb-gray text-base font-sans font-normal"> (+ email optionnel)</span>
        </p>
      </div>
    </section>
  );
}

import { clientRequirements, site } from "../config/site";
import { useReveal } from "../hooks/useReveal";
import { CheckIcon } from "./Icons";

export default function ClientChecklist() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="py-24 sm:py-[100px] bg-kb-cream reveal" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">Préparez votre projet</span>
            <h2 className="section-title">Ce que vous devez fournir</h2>
            <p className="section-subtitle">
              Plus vos éléments sont complets, plus vite on livre. Le délai de {site.deliveryTime} démarre à la
              réception de tout le contenu.
            </p>
          </div>

          <div className="card p-7 sm:p-8">
            <ul className="space-y-4">
              {clientRequirements.map((item, i) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-kb-gold/15 text-kb-gold">
                    <CheckIcon className="w-4 h-4" />
                  </span>
                  <span className="text-sm text-kb-gray pt-1">
                    <span className="text-kb-gray-light font-mono text-xs mr-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

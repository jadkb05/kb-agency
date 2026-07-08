import { portfolio } from "../config/site";
import { useReveal } from "../hooks/useReveal";

export default function PortfolioSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="realisations" className="py-24 sm:py-[100px] reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Notre style</span>
          <h2 className="section-title">Un aperçu de nos créations</h2>
          <p className="section-subtitle mx-auto">
            Chaque site est unique et pensé pour votre métier. Voici le niveau de qualité que vous pouvez attendre.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {portfolio.map((item) => (
            <div key={item.title} className="card overflow-hidden !transform-none hover:!-translate-y-1.5">
              <div className={`h-[200px] bg-gradient-to-br ${item.gradient} flex items-center justify-center p-6`}>
                <div className="w-[75%] h-[75%] bg-white rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.3)] p-3.5 flex flex-col gap-2">
                  <div className="h-2 rounded bg-kb-gold w-[40%]" />
                  <div className="h-2 rounded bg-kb-border w-[60%]" />
                  <div className="flex-1 bg-[#F0F2F5] rounded-md mt-1" />
                  <div className="h-2 rounded bg-kb-border" />
                </div>
              </div>
              <div className="p-6">
                <span className="inline-block font-display text-xs font-semibold text-kb-gold uppercase tracking-wider mb-2.5">
                  {item.tag}
                </span>
                <h3 className="font-display text-[19px] font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-kb-gray">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-11">
          <p className="inline-block w-full bg-kb-cream px-7 py-4 rounded-xl text-[15px] text-kb-gray">
            Vous serez parmi nos premiers clients.{" "}
            <strong className="text-kb-navy">Votre projet figurera bientôt ici</strong> — et vous bénéficiez du
            tarif de lancement.
          </p>
        </div>
      </div>
    </section>
  );
}

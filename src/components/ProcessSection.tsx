import { processSteps } from "../config/site";
import { useReveal } from "../hooks/useReveal";

export default function ProcessSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="process" className="py-24 sm:py-[100px] bg-kb-cream reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Comment ça marche</span>
          <h2 className="section-title">5 étapes, zéro mauvaise surprise</h2>
          <p className="section-subtitle mx-auto">
            Un déroulement simple et transparent. Vous validez à chaque étape, on s'occupe de toute la technique.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4 relative mt-10">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-kb-gold/40 via-kb-gold/20 to-transparent" />

          {processSteps.map((step) => (
            <div key={step.step} className="text-center relative">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-white border-2 border-kb-gold flex items-center justify-center font-display font-bold text-xl text-kb-navy shadow-card relative z-10">
                {step.step}
              </div>
              <h3 className="font-display text-lg font-bold mb-2.5">{step.title}</h3>
              <p className="text-sm text-kb-gray leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

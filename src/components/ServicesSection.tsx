import { services } from "../config/site";
import { useReveal } from "../hooks/useReveal";

const serviceIcons = [
  "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2",
  "M3 9a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M7 12h4m-4 3h6M3 9l0-2a2 2 0 012-2h14a2 2 0 012 2v2",
  "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z M9 13h6m-6 3h6",
  "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
];

export default function ServicesSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="services" className="py-24 sm:py-[100px] reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Ce que vous recevez</span>
          <h2 className="section-title">Un pack complet, clé en main</h2>
          <p className="section-subtitle mx-auto">
            Quatre livrables essentiels pour lancer ou moderniser l'image de votre entreprise, réunis dans une
            seule offre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {services.map((service, i) => (
            <div
              key={service.num}
              className="group relative card p-9 overflow-hidden hover:before:scale-x-100 before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-gold-gradient before:scale-x-0 before:origin-left before:transition-transform before:duration-300"
            >
              <p className="font-display text-sm font-bold text-kb-gold tracking-wider mb-4">{service.num}</p>
              <div className="w-16 h-16 rounded-2xl bg-navy-gradient flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-kb-gold-light" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={serviceIcons[i]} />
                </svg>
              </div>
              <h3 className="font-display text-[23px] font-bold mb-3.5">{service.title}</h3>
              <p className="text-[15.5px] text-kb-gray leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

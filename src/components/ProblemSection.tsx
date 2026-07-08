import { problems } from "../config/site";
import { useReveal } from "../hooks/useReveal";

const icons = [
  <path key="1" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
  <path
    key="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  />,
  <path
    key="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
  />,
];

export default function ProblemSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="py-24 sm:py-[100px] bg-kb-cream reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Pourquoi KB Agency</span>
          <h2 className="section-title">Créer sa présence en ligne, c'est un casse-tête</h2>
          <p className="section-subtitle mx-auto">
            Vous êtes bon dans votre métier. Le web, c'est le nôtre. On enlève tous les obstacles entre vous
            et vos futurs clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {problems.map((item, i) => (
            <div key={item.title} className="card p-8">
              <div className="w-14 h-14 rounded-[14px] bg-kb-navy/7 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-kb-navy" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  {icons[i]}
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-[15px] text-kb-gray leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

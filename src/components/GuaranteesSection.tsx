import { guarantees } from "../config/site";
import { useReveal } from "../hooks/useReveal";

const icons = [
  "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",
  "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  "M5 13l4 4L19 7",
];

export default function GuaranteesSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="py-24 sm:py-[100px] reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Vos garanties</span>
          <h2 className="section-title">La tranquillité, noir sur blanc</h2>
          <p className="section-subtitle mx-auto">
            On travaille en toute transparence. Voici nos engagements envers vous.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((item, i) => (
            <div key={item.title} className="card text-center px-5 py-8 !transform-none hover:!-translate-y-1">
              <div className="w-[60px] h-[60px] mx-auto mb-4 rounded-full bg-kb-gold/10 flex items-center justify-center">
                <svg className="w-[30px] h-[30px] text-kb-gold" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={icons[i]} />
                </svg>
              </div>
              <h3 className="font-display text-[17px] font-bold mb-2.5">{item.title}</h3>
              <p className="text-sm text-kb-gray">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

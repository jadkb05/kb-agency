import { useState } from "react";
import { faqItems } from "../config/site";
import { useReveal } from "../hooks/useReveal";

export default function FaqSection() {
  const ref = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 sm:py-[100px] reveal" ref={ref}>
      <div className="section-container">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="section-label">Questions fréquentes</span>
          <h2 className="section-title">Tout ce que vous devez savoir</h2>
          <p className="section-subtitle mx-auto">
            Les réponses aux questions que se posent la plupart de nos clients.
          </p>
        </div>

        <div className="max-w-[820px] mx-auto space-y-4">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.question}
                className={`card overflow-hidden !transform-none ${isOpen ? "border-kb-gold shadow-card" : ""}`}
              >
                <button
                  type="button"
                  className="w-full px-7 py-6 flex items-center justify-between gap-5 text-left font-display font-semibold text-[17px] text-kb-navy"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-kb-gold" : "bg-kb-cream"
                    }`}
                  >
                    <svg
                      className={`w-[18px] h-[18px] transition-transform ${isOpen ? "rotate-45 text-kb-navy-deep" : "text-kb-navy"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                    </svg>
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-350"
                  style={{ maxHeight: isOpen ? "400px" : "0" }}
                >
                  <p className="px-7 pb-6 text-[15.5px] text-kb-gray leading-relaxed">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

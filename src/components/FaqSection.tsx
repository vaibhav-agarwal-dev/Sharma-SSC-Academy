import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/academy';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#E5E8ED] bg-[#FAFAF7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              FAQ
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.4rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#687386]">
              Quick answers about courses, demo sessions, batch timings, and how to
              reach the academy.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E5E8ED] rounded-xl border border-[#E5E8ED] bg-white px-6 sm:px-8">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `faq-button-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={item.question} className="py-5">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(index)}
                        className="flex w-full items-center justify-between gap-4 text-left font-display text-[17px] font-bold text-[#142B4B] transition-colors hover:text-[#B45309] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28] cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#687386] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#F28C28]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pt-3 pr-8 text-[15px] leading-[1.7] text-[#687386]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

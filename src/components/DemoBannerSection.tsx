import { ArrowRight, Clock } from 'lucide-react';
import { ACADEMY_INFO, type DemoTimeSlot } from '../config/academy';

interface DemoBannerSectionProps {
  onSelectSlot: (slot?: DemoTimeSlot) => void;
}

export function DemoBannerSection({ onSelectSlot }: DemoBannerSectionProps) {
  return (
    <section className="bg-[#142B4B] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.09em] text-[#F28C28]">
              FREE DEMO CLASS
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
              Experience a Class Before You Join.
            </h2>
            <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.68] text-slate-300">
              Book a free 45-minute demo session and explore our teaching approach.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectSlot()}
                className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-bold text-[#142B4B] transition-colors duration-200 hover:bg-[#D97714] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <span>Book Your Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-[#203F65]/60 p-6">
              <p className="text-xs font-semibold tracking-[0.06em] text-slate-300">
                AVAILABLE DEMO SLOTS
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {ACADEMY_INFO.demoSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => onSelectSlot(slot)}
                    className="flex min-h-[50px] items-center justify-between rounded-md border border-white/15 bg-[#142B4B]/60 px-4 py-3 text-left transition-all duration-200 hover:border-[#F28C28] hover:bg-[#142B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-white tabular-nums">
                      <Clock className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                      <span>{slot}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-300">
                      45 min
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

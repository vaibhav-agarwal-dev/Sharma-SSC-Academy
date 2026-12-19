import { BookOpenCheck, ClipboardCheck, Landmark, TrainFront } from 'lucide-react';
import { TRUST_STRIP_ITEMS } from '../config/academy';

const ICONS = [BookOpenCheck, Landmark, TrainFront, ClipboardCheck] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Core preparation areas"
      className="border-y border-[#E5E8ED] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-8">
          {TRUST_STRIP_ITEMS.map((label, index) => {
            const Icon = ICONS[index] ?? BookOpenCheck;
            return (
              <div
                key={label}
                className="flex items-center gap-3 text-sm font-semibold text-[#142B4B]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FAFAF7] border border-[#E5E8ED] text-[#203F65]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="leading-snug">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

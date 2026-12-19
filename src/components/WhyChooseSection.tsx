import {
  BookOpen,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HelpCircle,
  LineChart,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../config/academy';

const BENEFIT_ICONS: Record<(typeof WHY_CHOOSE_ITEMS)[number]['key'], typeof GraduationCap> = {
  faculty: GraduationCap,
  material: BookOpen,
  mocks: ClipboardCheck,
  guidance: Compass,
  doubts: HelpCircle,
  tracking: LineChart,
};

export function WhyChooseSection() {
  return (
    <section className="border-t border-[#E5E8ED] bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[58ch]">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
            WHY CHOOSE US
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
            Built Around Consistent Exam Readiness
          </h2>
          <p className="mt-3 text-[15px] leading-[1.68] text-[#687386]">
            Six practical classroom pillars supporting steady preparation across
            every SSC, Banking, and Railway batch.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = BENEFIT_ICONS[item.key];
            return (
              <div
                key={item.key}
                className="rounded-xl border border-[#E5E8ED] bg-[#FAFAF7] p-6 transition-colors duration-200 hover:border-[#142B4B]/25 hover:bg-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#142B4B] text-[#F28C28]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[18px] font-bold tracking-tight text-[#142B4B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#687386]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

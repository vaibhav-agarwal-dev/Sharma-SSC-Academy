import { Info } from 'lucide-react';
import { DEMO_RESULTS } from '../config/academy';

export function ResultsSection() {
  return (
    <section
      id="results"
      className="border-t border-[#E5E8ED] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[58ch]">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              RESULTS SHOWCASE
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Illustrative Demo Data – Not Actual Student Results
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#687386]">
              These sample entries demonstrate the visual layout for publishing
              future verified exam outcomes. They do not represent real students,
              actual selections, or guaranteed results.
            </p>
          </div>
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs leading-relaxed text-amber-950 md:max-w-[300px]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              Replace with verified candidate records before publishing a live
              institute site.
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_RESULTS.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col rounded-xl border border-[#E5E8ED] bg-[#FAFAF7] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#142B4B]/25 hover:bg-white hover:shadow-[0_10px_24px_rgba(20,43,75,0.06)]"
            >
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#142B4B] font-display text-sm font-extrabold text-white"
                >
                  {entry.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-[16px] font-bold text-[#142B4B]">
                    {entry.label}
                  </h3>
                  <p className="text-xs text-[#687386]">{entry.cohort}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5E8ED] pt-4">
                <p className="text-xs font-medium text-[#687386]">{entry.exam}</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#142B4B] tabular-nums">
                  {entry.scoreLabel}
                </p>
                <p className="mt-1.5 text-xs text-[#687386]">
                  {entry.highlight}
                  <span className="mx-1.5 text-[#E5E8ED]" aria-hidden="true">·</span>
                  Demo Only
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

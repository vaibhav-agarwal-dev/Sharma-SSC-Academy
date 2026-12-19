import { DEMO_TESTIMONIALS } from '../config/academy';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-[#E5E8ED] bg-[#FAFAF7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              TESTIMONIALS
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Student Voices (Sample Layout)
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#687386]">
            Fictional sample testimonials for demonstration — these quotes do not
            represent verified reviews or real individuals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#E5E8ED] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#142B4B]/25 hover:shadow-[0_10px_24px_rgba(20,43,75,0.06)]"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309]">
                  Fictional Sample Testimonial
                </p>
                <blockquote className="mt-4 text-[15px] leading-[1.72] text-[#202938]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#E5E8ED] pt-5">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#142B4B] font-display text-sm font-bold text-[#F28C28]"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-[15px] font-bold text-[#142B4B]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#687386]">{item.track}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

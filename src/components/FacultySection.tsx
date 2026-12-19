import { DEMO_FACULTY } from '../config/academy';

export function FacultySection() {
  return (
    <section
      id="faculty"
      className="border-t border-[#E5E8ED] bg-[#FAFAF7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              FACULTY
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Dedicated Guidance Team
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#687386]">
            Illustrative demo faculty profiles only — no real identities, photos, or
            academic qualifications are represented here.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {DEMO_FACULTY.map((member) => (
            <article
              key={member.id}
              className="flex flex-col rounded-xl border border-[#E5E8ED] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#142B4B]/25 hover:shadow-[0_10px_24px_rgba(20,43,75,0.06)]"
            >
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#142B4B] font-display text-lg font-extrabold text-[#F28C28]"
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#B45309]">
                    Illustrative Demo Profile
                  </p>
                  <h3 className="truncate font-display text-[18px] font-bold text-[#142B4B]">
                    {member.name}
                  </h3>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E5E8ED] pt-4 text-sm">
                <p className="font-semibold text-[#142B4B]">{member.role}</p>
                <p className="mt-0.5 text-xs text-[#687386]">{member.focusArea}</p>
                <p className="mt-3 leading-[1.65] text-[#687386]">
                  {member.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

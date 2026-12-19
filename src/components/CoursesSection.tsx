import { ArrowRight, CalendarDays, Clock, Landmark, Target, TrainFront } from 'lucide-react';
import { COURSES, type CourseItem, type CourseOption } from '../config/academy';
import { ResilientImage } from './ResilientImage';

interface CoursesSectionProps {
  onEnquireCourse: (course: CourseOption) => void;
}

const COURSE_ICONS: Record<CourseItem['iconKey'], typeof Target> = {
  target: Target,
  landmark: Landmark,
  train: TrainFront,
};

const CARD_ACCENTS: Record<CourseItem['id'], string> = {
  'ssc-cgl': 'bg-[#142B4B] text-white',
  banking: 'bg-[#203F65] text-white',
  railway: 'bg-[#F28C28] text-[#142B4B]',
};

export function CoursesSection({ onEnquireCourse }: CoursesSectionProps) {
  return (
    <section
      id="courses"
      className="border-t border-[#E5E8ED] bg-[#FAFAF7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              COURSES
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Choose Your Preparation Path
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#687386]">
            All course fees, durations, and batch timings shown below are fictional
            sample figures for demonstration.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {COURSES.map((course) => {
            const Icon = COURSE_ICONS[course.iconKey];
            const accentClass = CARD_ACCENTS[course.id] ?? 'bg-[#142B4B] text-white';

            return (
              <article
                key={course.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E8ED] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#142B4B]/30 hover:shadow-[0_12px_28px_rgba(20,43,75,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#142B4B]/5">
                  <ResilientImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackLabel={course.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md ${accentClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="text-xs font-medium text-[#687386] tabular-nums">
                      Duration: {course.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[22px] font-extrabold tracking-tight text-[#142B4B]">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.65] text-[#687386]">
                    {course.summary}
                  </p>

                  <div className="mt-6 flex items-baseline justify-between border-t border-[#E5E8ED] pt-4">
                    <span className="text-sm font-medium text-[#687386]">Course Fee</span>
                    <span className="font-display text-2xl font-extrabold text-[#142B4B] tabular-nums">
                      {course.fee}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-[#E5E8ED] pt-4 text-sm text-[#202938]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#687386]">
                        <CalendarDays className="h-4 w-4 text-[#203F65]" aria-hidden="true" />
                        <span>Morning</span>
                      </span>
                      <span className="font-semibold text-[#142B4B] tabular-nums">
                        {course.morningBatch}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#687386]">
                        <Clock className="h-4 w-4 text-[#203F65]" aria-hidden="true" />
                        <span>Evening</span>
                      </span>
                      <span className="font-semibold text-[#142B4B] tabular-nums">
                        {course.eveningBatch}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquireCourse(course.enquiryValue)}
                    className="mt-6 inline-flex min-h-[46px] w-full shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-md bg-[#142B4B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F28C28] hover:text-[#142B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

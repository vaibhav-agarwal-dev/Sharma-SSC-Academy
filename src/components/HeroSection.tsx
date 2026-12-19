import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO_MEDIA, scrollToSection } from '../config/academy';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookDemo: () => void;
}

const HERO_HIGHLIGHTS = [
  'Exam-focused preparation',
  'Regular mock tests',
  'Personalised guidance',
] as const;

export function HeroSection({ onBookDemo }: HeroSectionProps) {
  return (
    <section id="home" className="bg-[#FAFAF7] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6 animate-hero-enter">
            <p className="text-xs font-semibold tracking-[0.09em] text-[#B45309]">
              JAIPUR&apos;S COMPETITIVE EXAM PREPARATION
            </p>

            <h1 className="mt-3.5 font-display text-[clamp(2.35rem,4.5vw,3.55rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#142B4B]">
              Prepare Today.{' '}
              <span className="text-[#F28C28]">Succeed</span> Tomorrow.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.68] text-[#687386] sm:text-[17px]">
              Build your confidence for SSC, Banking and Railway examinations with
              structured preparation, expert guidance and regular practice.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-md bg-[#142B4B] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#203F65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
              >
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#courses')}
                className="inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center rounded-md border border-[#142B4B]/25 bg-white px-6 py-3 text-[15px] font-semibold text-[#142B4B] transition-colors duration-200 hover:border-[#142B4B] hover:bg-[#142B4B]/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
              >
                Explore Courses
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#E5E8ED] pt-6 text-sm font-medium text-[#202938]">
              {HERO_HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#F28C28]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[290px] sm:min-h-[370px] lg:min-h-[430px] pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-6 top-6 rounded-xl border-2 border-[#F28C28]/70 bg-[#F28C28]/10"
              />
              <div className="relative h-full overflow-hidden rounded-xl border border-[#E5E8ED] bg-white shadow-[0_12px_34px_rgba(20,43,75,0.1)]">
                <ResilientImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  fallbackLabel="Classroom Session · Jaipur"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#142B4B]/65 via-[#142B4B]/15 to-transparent"
                />
                <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium text-white/95 sm:text-sm">
                  Sharma SSC Academy
                  <span className="mx-2 text-white/60" aria-hidden="true">·</span>
                  Demonstration Coaching Website
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

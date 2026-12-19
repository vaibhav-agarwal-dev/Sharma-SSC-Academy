import { ABOUT_HIGHLIGHTS, ABOUT_MEDIA } from '../config/academy';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-[#E5E8ED] bg-[#FAFAF7] sm:min-h-[340px]">
              <ResilientImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                fallbackLabel="Faculty Guidance · Sharma SSC Academy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309]">
              ABOUT THE ACADEMY
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.1vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#142B4B]">
              Focused Preparation. Better Learning.
            </h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-[#687386]">
              Sharma SSC Academy is a demonstration coaching institute in Jaipur,
              Rajasthan designed to showcase structured competitive-exam preparation
              for SSC CGL, Banking, and Railway aspirants through clear routines,
              organised material, and attentive guidance.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5E8ED] pt-7 sm:grid-cols-3 sm:gap-7">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div key={item.title}>
                  <p className="text-xs font-bold text-[#B45309] tabular-nums">
                    0{idx + 1}.
                  </p>
                  <h3 className="mt-1.5 font-display text-[16px] font-bold leading-snug text-[#142B4B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#687386]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

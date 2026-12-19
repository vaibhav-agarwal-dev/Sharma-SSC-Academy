import { GraduationCap, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  ACADEMY_INFO,
  COURSES,
  getWhatsAppNumber,
  getWhatsAppUrl,
  isPlaceholderWhatsApp,
  NAV_LINKS,
  scrollToSection,
  type CourseOption,
} from '../config/academy';

interface FooterProps {
  onSelectCourse: (course: CourseOption) => void;
}

export function Footer({ onSelectCourse }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl();
  const whatsappIsPlaceholder = isPlaceholderWhatsApp(getWhatsAppNumber());

  return (
    <footer id="contact" className="bg-[#142B4B] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F28C28] text-[#142B4B]">
                <GraduationCap className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                {ACADEMY_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-[40ch] text-sm leading-[1.7] text-slate-300/90">
              Demonstration competitive-examination coaching institute website built
              to showcase structured enquiry generation and automation readiness for
              SSC, Banking, and Railway preparation.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-300 transition-colors hover:text-[#F28C28]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Courses</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.enquiryValue)}
                    className="text-left text-slate-300 transition-colors hover:text-[#F28C28] cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#enquiry');
                  }}
                  className="text-slate-300 transition-colors hover:text-[#F28C28]"
                >
                  Book Free Demo
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden="true" />
                <span>{ACADEMY_INFO.shortLocation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden="true" />
                <span className="tabular-nums">{ACADEMY_INFO.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden="true" />
                <span className="break-all">{ACADEMY_INFO.emailDisplay}</span>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/20 bg-[#203F65]/70 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#25D366] hover:bg-[#25D366]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>
                    WhatsApp{whatsappIsPlaceholder ? ' (Demo Placeholder)' : ''}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {ACADEMY_INFO.name}. All rights reserved.
          </p>
          <p>
            Fictional demonstration website — all contact, faculty, result, and review entries are illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}

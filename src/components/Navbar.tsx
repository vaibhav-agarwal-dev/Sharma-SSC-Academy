import { useEffect, useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { ACADEMY_INFO, NAV_LINKS, scrollToSection } from '../config/academy';

interface NavbarProps {
  onBookDemo: () => void;
}

export function Navbar({ onBookDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onBookDemo();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#E5E8ED] bg-white/95 backdrop-blur-md shadow-[0_1px_10px_rgba(20,43,75,0.05)]'
          : 'border-[#E5E8ED] bg-white'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#142B4B] text-white">
            <GraduationCap className="h-[19px] w-[19px]" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="font-display text-[17px] font-extrabold tracking-tight text-[#142B4B]">
            {ACADEMY_INFO.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#687386] transition-colors hover:text-[#142B4B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F28C28] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#F28C28] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-md bg-[#F28C28] px-4 py-2.5 text-sm font-semibold text-[#142B4B] transition-colors duration-200 hover:bg-[#D97714] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B4B] cursor-pointer"
          >
            Book Free Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E8ED] text-[#142B4B] transition-colors hover:bg-[#FAFAF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-panel" className="border-t border-[#E5E8ED] bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-[15px] font-medium text-[#202938] transition-colors hover:bg-[#FAFAF7] hover:text-[#142B4B]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#F28C28] px-4 py-2.5 text-[15px] font-semibold text-[#142B4B] transition-colors hover:bg-[#D97714] hover:text-white cursor-pointer"
            >
              Book Free Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

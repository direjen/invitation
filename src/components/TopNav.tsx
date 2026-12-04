import { CalendarPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';

interface TopNavProps {
  visible: boolean;
  onDownloadCalendar: () => void;
}

const NAV_ITEMS = [
  { href: '#scripture', label: 'Scripture' },
  { href: '#save-date', label: 'Date Reveal' },
  { href: '#invitation', label: 'Invitation' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#details', label: 'Details' },
] as const;

export function TopNav({ visible, onDownloadCalendar }: TopNavProps) {
  const [activeId, setActiveId] = useState<string>('scripture');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const sectionEls = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visible]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-[#C29B4D]/25 bg-[#FFFDF9]/90 backdrop-blur-md transition-all duration-500 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:h-16 sm:px-8">
        {/* Zone 1: Single-line editorial wordmark */}
        <a
          href="#scripture"
          className="font-serif text-xl font-semibold tracking-wide text-[#241C14] transition-colors hover:text-[#8A6522] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {WEDDING.groomDisplay} &amp; {WEDDING.brideDisplay}
        </a>

        {/* Zone 2: Clean typographic navigation links */}
        <nav
          aria-label="Invitation sections"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#8A6522]'
                    : 'text-[#56483A] hover:text-[#241C14]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C29B4D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onDownloadCalendar}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#C29B4D]/55 bg-[#FAF6EE] px-4 py-2 text-xs font-medium tracking-[0.08em] text-[#8A6522] transition-colors duration-200 hover:border-[#8A6522] hover:bg-[#F3ECE0] whitespace-nowrap shrink-0"
        >
          <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Add to Calendar</span>
        </button>
      </div>

      {/* Hairline gold reading progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C29B4D] via-[#DFC487] to-[#8A6522] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}

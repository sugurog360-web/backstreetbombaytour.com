import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT } from '../data/tours';

interface HeaderProps {
  onEnquireClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Walks', href: '#walks' },
  { label: 'Food Trails', href: '#food-trails' },
  { label: 'Your Guide', href: '#guide' },
  { label: 'Guest Stories', href: '#guest-experience' },
];

export function Header({ onEnquireClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCD5C7] bg-[#F8F5EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#12413F] whitespace-nowrap shrink-0"
        >
          {CONTACT.brand}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#525B57] transition-colors hover:text-[#12413F] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button (+ mobile toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#12413F] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCD5C7] text-[#18201E] transition-colors hover:bg-[#EFECE4] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#DCD5C7] bg-[#F8F5EE] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#DCD5C7]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center text-base font-medium text-[#18201E] transition-colors hover:text-[#12413F]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick();
            }}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-md bg-[#12413F] px-5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] cursor-pointer"
          >
            Enquire about a walk
          </button>
        </nav>
      )}
    </header>
  );
}

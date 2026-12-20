import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#systems', label: 'Systems' },
  { href: '#artifacts', label: 'Artifacts' },
  { href: '#trace-lab', label: 'Trace Lab' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full pt-7 pb-4">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="h-9 w-9 overflow-hidden rounded-full border border-[#14201E]/80 bg-[#EBE4D5] transition-transform group-hover:scale-105">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-editorial text-2xl font-bold tracking-tight text-[#14201E]">
            {PROFILE.monogram}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#14201E]/80 transition-colors hover:text-[#E05A3F]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="link-editorial text-sm font-semibold text-[#14201E]"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="inline-flex cursor-pointer items-center justify-center border border-[#14201E]/30 bg-[#F6F3EC] p-2 text-[#14201E] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mx-5 mt-3 border border-[#14201E]/25 bg-[#F6F3EC] p-4 shadow-md md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#14201E] hover:text-[#E05A3F]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="link-editorial pt-1 text-sm font-semibold text-[#14201E]"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

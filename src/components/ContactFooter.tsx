import { useState } from 'react';
import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { FooterBlueprintEmblem } from './SchematicArt';

export function ContactFooter() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(field);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      if (field === 'email') window.location.href = `mailto:${val}`;
    }
  };

  return (
    <footer id="contact" className="bg-drafting-light border-t border-[#14201E]/15 text-[#14201E]">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial CTA */}
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-editorial text-4xl font-bold tracking-tight text-[#14201E] sm:text-5xl sm:leading-[1.1]">
              Building production AI? Let&apos;s talk.
            </h2>

            <p className="max-w-xl font-editorial text-lg text-[#14201E]/80 sm:text-xl">
              {PROFILE.availability}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#14201E] px-6 py-3.5 text-sm font-semibold text-[#F6F3EC] transition-colors hover:bg-[#1A4D3E]"
              >
                <Download className="h-4 w-4 text-[#E6A23C]" />
                <span>Download resume</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="link-editorial cursor-pointer text-sm font-semibold text-[#14201E]"
              >
                {copied === 'email' ? 'Email copied!' : 'Email'}
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="link-editorial text-sm font-semibold text-[#14201E]"
              >
                LinkedIn
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-editorial text-sm font-semibold text-[#14201E]"
              >
                GitHub
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="link-editorial cursor-pointer text-sm font-semibold text-[#14201E]"
              >
                {copied === 'phone' ? 'Copied phone!' : PROFILE.phone}
              </button>
            </div>
          </div>

          {/* Right Original Architectural Blueprint Emblem */}
          <div className="lg:col-span-5">
            <FooterBlueprintEmblem />
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#14201E]/25 pt-6 text-xs text-[#14201E]/70 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <nav className="flex flex-wrap items-center gap-6 font-medium">
            <a href="#systems" className="hover:text-[#E05A3F]">
              Systems
            </a>
            <a href="#artifacts" className="hover:text-[#E05A3F]">
              Artifacts
            </a>
            <a href="#trace-lab" className="hover:text-[#E05A3F]">
              Trace Lab
            </a>
            <a href="#experience" className="hover:text-[#E05A3F]">
              Experience
            </a>
            <a href="#top" className="hover:text-[#E05A3F]">
              Back to top
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

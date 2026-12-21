import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import {
  BENCHMARKS,
  FEATURED_SYSTEMS,
  VISUAL_ASSETS,
  type FeaturedSystem,
} from '../data/portfolioData';
import { SystemSchematic } from './SchematicArt';

export function ProjectShowcase() {
  const [activeSystem, setActiveSystem] = useState<FeaturedSystem | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveSystem(null);
        setLightboxIdx(null);
      }
      if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % VISUAL_ASSETS.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + VISUAL_ASSETS.length) % VISUAL_ASSETS.length,
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  return (
    <div className="space-y-16">
      {/* BENTO ROW 1: 2-Col Featured Systems + 1-Col Deep Forest Benchmarks Panel */}
      <section id="systems" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left 2 Columns: Selected Systems */}
        <div className="lg:col-span-8 space-y-6">
          <div className="border-t-2 border-[#E05A3F] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-3 w-3 bg-[#E05A3F]" />
                <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC] sm:text-[28px]">
                  Featured systems
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#F6F3EC]/50">
                Click any card for the full architecture dossier
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FEATURED_SYSTEMS.map((sys, idx) => (
              <article
                key={sys.id}
                onClick={() => setActiveSystem(sys)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveSystem(sys);
                  }
                }}
                className="group flex cursor-pointer flex-col border border-[#F6F3EC]/12 bg-[#181D21] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E05A3F]/75"
              >
                {/* Technical Schematic Plate */}
                <div className="bg-plate-cream relative aspect-[16/9] w-full overflow-hidden border-b border-[#F6F3EC]/10 p-2">
                  <span className="absolute top-2.5 left-2.5 z-10 border border-[#14201E]/40 bg-[#F6F3EC]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#14201E]">
                    SYS 0{idx + 1}
                  </span>
                  <SystemSchematic kind={sys.schematic} />
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-[#2DD4A0]/50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2DD4A0]">
                      {sys.tag}
                    </span>
                    <span className="text-xs text-[#E6A23C]">{sys.meta}</span>
                  </div>

                  <h3 className="font-editorial text-xl font-semibold leading-snug text-[#F6F3EC] transition-colors group-hover:text-[#F4A261]">
                    <span className="link-editorial-dark">{sys.title}</span>
                  </h3>

                  <p className="text-[13.5px] leading-relaxed text-[#F6F3EC]/75">
                    {sys.summary}
                  </p>

                  <div className="mt-auto pt-3 font-mono text-[11px] leading-relaxed text-[#F6F3EC]/45">
                    {sys.stackLine}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Solid Deep Forest Emerald Panel — Verified Proof & Benchmarks */}
        <aside className="lg:col-span-4 border-t-2 border-[#E6A23C] bg-[#143A30] p-6 sm:p-7 space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-3 w-3 rotate-45 bg-[#E6A23C]" />
            <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC]">
              Measured proof
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-[#F6F3EC]/75">
            Real numbers logged from automated evaluations, cross-encoder ablations, and live latency profiling.
          </p>

          <div className="divide-y divide-[#F6F3EC]/15">
            {BENCHMARKS.map((b) => (
              <div key={b.id} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex items-baseline justify-between gap-3 border border-[#F6F3EC]/15 bg-[#0F2C24] px-3.5 py-2.5">
                  <span className="font-mono text-2xl font-bold text-[#2DD4A0] tabular-nums">
                    {b.figure}
                  </span>
                  <span className="font-mono text-[11px] text-[#E6A23C] text-right">
                    {b.label}
                  </span>
                </div>

                <div className="text-[11px] font-medium text-[#E6A23C]">{b.meta}</div>

                <h3 className="font-editorial text-lg font-semibold leading-snug text-[#F6F3EC]">
                  {b.title}
                </h3>

                <p className="text-xs leading-relaxed text-[#F6F3EC]/80">{b.detail}</p>

                <div className="font-mono text-[11px] text-[#F6F3EC]/50">{b.tags}</div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      {/* BENTO ROW 2: Production Artifacts & Real Live Captures (3 Real PNGs) */}
      <section id="artifacts" className="space-y-6">
        <div className="border-t-2 border-[#2DD4A0] pt-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-3 w-3 rounded-full bg-[#2DD4A0]" />
              <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC] sm:text-[28px]">
                Production artifacts &amp; live captures
              </h2>
            </div>
            <p className="text-xs text-[#F6F3EC]/60">
              Verified screenshots from <span className="font-mono text-[#E6A23C]">agentic-rag-platform</span> · click to inspect full-screen.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {VISUAL_ASSETS.map((asset, idx) => (
            <button
              key={asset.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-[#F6F3EC]/12 bg-[#181D21] text-left transition-all hover:-translate-y-0.5 hover:border-[#2DD4A0]/70"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#F6F3EC]/10 bg-[#0A0E12]">
                <img
                  src={asset.src}
                  alt={asset.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 left-2.5 border border-[#F6F3EC]/25 bg-[#111518]/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E6A23C]">
                  {asset.fig} · {asset.tag}
                </span>
                <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center border border-[#F6F3EC]/25 bg-[#111518]/90 text-[#F6F3EC] transition-colors group-hover:border-[#2DD4A0] group-hover:text-[#2DD4A0]">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h3 className="font-editorial text-lg font-semibold text-[#F6F3EC] group-hover:text-[#2DD4A0] transition-colors">
                  {asset.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#F6F3EC]/70">{asset.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Architecture Dossier Modal (On clicking any Featured System) */}
      {activeSystem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveSystem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#F6F3EC]/20 bg-[#14191D] p-6 sm:p-8 text-[#F6F3EC] shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F6F3EC]/12 pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-[#2DD4A0]/50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2DD4A0]">
                    {activeSystem.tag}
                  </span>
                  <span className="text-xs text-[#E6A23C]">{activeSystem.meta}</span>
                </div>
                <h3 className="font-editorial text-2xl font-bold leading-snug text-[#F6F3EC]">
                  {activeSystem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveSystem(null)}
                aria-label="Close dossier"
                className="cursor-pointer border border-[#F6F3EC]/20 bg-[#1C2227] p-2 text-[#F6F3EC]/80 hover:border-[#E05A3F] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {activeSystem.metrics.map((m) => (
                <div key={m.label} className="border border-[#F6F3EC]/12 bg-[#111518] p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F6F3EC]/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#2DD4A0]">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Problem */}
            <div className="border-l-2 border-[#E05A3F] bg-[#111518] p-4 space-y-1">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E05A3F]">
                Problem Solved
              </div>
              <p className="text-sm leading-relaxed text-[#F6F3EC]/85">{activeSystem.problem}</p>
            </div>

            {/* 4-Stage Pipeline */}
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E6A23C]">
                System Pipeline
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeSystem.architectureSteps.map((st) => (
                  <div key={st.step} className="border border-[#F6F3EC]/12 bg-[#181D21] p-3.5 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#E6A23C]">
                      <span>{st.step}</span>
                      <span className="text-[#F6F3EC]">{st.label}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#F6F3EC]/75">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DD4A0]">
                Verified Engineering Details
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-[#F6F3EC]/80">
                {activeSystem.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E05A3F]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F6F3EC]/12 pt-4">
              <span className="font-mono text-[11px] text-[#F6F3EC]/50">{activeSystem.stackLine}</span>
              {activeSystem.repoUrl && (
                <a
                  href={activeSystem.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#E05A3F] px-4 py-2 font-mono text-xs font-semibold text-[#F6F3EC] hover:bg-[#c94d34]"
                >
                  <span>{activeSystem.repoLabel ?? 'View Repository'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal (Real Screenshots) */}
      {lightboxIdx !== null && VISUAL_ASSETS[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#F6F3EC]/20 bg-[#14191D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F6F3EC]/12 px-5 py-3.5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6A23C]">
                  {VISUAL_ASSETS[lightboxIdx].fig} · {lightboxIdx + 1} / {VISUAL_ASSETS.length}
                </span>
                <h4 className="font-editorial text-base font-bold text-[#F6F3EC]">
                  {VISUAL_ASSETS[lightboxIdx].title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + VISUAL_ASSETS.length) % VISUAL_ASSETS.length)
                  }
                  aria-label="Previous capture"
                  className="cursor-pointer border border-[#F6F3EC]/20 bg-[#1C2227] p-1.5 text-[#F6F3EC] hover:border-[#2DD4A0]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % VISUAL_ASSETS.length)}
                  aria-label="Next capture"
                  className="cursor-pointer border border-[#F6F3EC]/20 bg-[#1C2227] p-1.5 text-[#F6F3EC] hover:border-[#2DD4A0]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close modal"
                  className="cursor-pointer border border-[#F6F3EC]/20 bg-[#1C2227] p-1.5 text-[#F6F3EC] hover:border-[#E05A3F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-[#0B0E11] p-3">
              <img
                src={VISUAL_ASSETS[lightboxIdx].src}
                alt={VISUAL_ASSETS[lightboxIdx].title}
                className="mx-auto max-h-[72vh] w-auto border border-[#F6F3EC]/10 object-contain"
              />
            </div>

            <div className="border-t border-[#F6F3EC]/12 px-5 py-3 text-xs text-[#F6F3EC]/80">
              {VISUAL_ASSETS[lightboxIdx].caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

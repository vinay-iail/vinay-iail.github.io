import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="mx-auto max-w-[1160px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12 sm:pb-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-[#1A4D3E]">
            <span className="h-2 w-2 rounded-full bg-[#1A4D3E]" />
            <span>AI &amp; BACKEND SYSTEMS ENGINEER · MOUNT PLEASANT, MI</span>
          </div>

          <h1 className="font-editorial text-5xl font-bold tracking-tight text-[#14201E] sm:text-[62px] sm:leading-[1.06]">
            Hi, I&apos;m {PROFILE.firstName}.
          </h1>

          <p className="max-w-lg font-editorial text-xl leading-relaxed text-[#14201E]/85 sm:text-2xl">
            AI &amp; Backend Engineer with an M.S. in Computer Science from{' '}
            <a
              href={PROFILE.cmuUrl}
              target="_blank"
              rel="noreferrer"
              className="link-editorial font-medium text-[#14201E]"
            >
              Central Michigan University
            </a>{' '}
            and prior experience building InsurTech OCR &amp; NLP pipelines at iAssist Innovations Labs.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 bg-[#14201E] px-6 py-3.5 text-sm font-semibold text-[#F6F3EC] transition-all hover:bg-[#1A4D3E]"
            >
              <span>See my systems</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#trace-lab"
              className="inline-flex items-center gap-2 border border-[#14201E]/75 bg-[#F6F3EC] px-6 py-3.5 text-sm font-semibold text-[#14201E] transition-colors hover:border-[#E05A3F] hover:text-[#E05A3F]"
            >
              <span>Inspect live traces</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="link-editorial ml-1 text-sm font-semibold text-[#14201E]"
            >
              Resume PDF
            </a>
          </div>
        </div>

        {/* Right Architectural Portrait Specimen Plate (100% Original Motif) */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[520px]">
            {/* Offset Terracotta & Forest Drafting Frame */}
            <div className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full border border-[#14201E]/80 bg-[#1A4D3E]" />

            <div className="relative border border-[#14201E] bg-[#EBE4D5] p-4 sm:p-5">
              {/* Top Spec Bar */}
              <div className="flex items-center justify-between border-b border-[#14201E]/25 pb-3 font-mono text-[11px] uppercase tracking-wider text-[#14201E]">
                <span className="font-semibold">DOSSIER // 01 · VINAY SIMMA</span>
                <span className="inline-flex items-center gap-1.5 text-[#1A4D3E] font-semibold">
                  <span className="h-2 w-2 rounded-full bg-[#1A4D3E]" />
                  OPEN TO US ROLES
                </span>
              </div>

              {/* Photo + Geometric Architectural Framing */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-stretch">
                <div className="relative overflow-hidden border border-[#14201E] bg-[#14201E] sm:col-span-7">
                  <img
                    src={PROFILE.portrait}
                    alt={`${PROFILE.name} in Chicago at golden hour`}
                    className="h-full max-h-[300px] w-full object-cover object-top"
                  />
                  <div className="absolute right-2.5 bottom-2.5 border border-[#14201E] bg-[#F6F3EC]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#14201E]">
                    M.S. CS · GPA 3.5 / 4.0
                  </div>
                </div>

                {/* Right Vertical Telemetry Spec Column */}
                <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
                  <div className="border border-[#14201E]/85 bg-[#14201E] p-3 text-[#F6F3EC]">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#E6A23C]">
                      NOW ENGINEERING
                    </div>
                    <div className="mt-1.5 min-h-[42px] text-xs font-semibold leading-snug text-[#F6F3EC]">
                      {PROFILE.rotatingRoles[roleIdx]}
                    </div>
                    <div className="mt-2 flex gap-1">
                      {PROFILE.rotatingRoles.map((_, i) => (
                        <span
                          key={i}
                          className={`h-1 flex-1 transition-colors ${
                            i === roleIdx ? 'bg-[#E05A3F]' : 'bg-[#F6F3EC]/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
                    <div className="border border-[#14201E]/35 bg-[#F6F3EC] px-3 py-2.5">
                      <div className="font-mono text-lg font-bold text-[#1A4D3E] tabular-nums">
                        95.8%
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#14201E]/70">
                        RAG Context Recall
                      </div>
                    </div>
                    <div className="border border-[#14201E]/35 bg-[#F6F3EC] px-3 py-2.5">
                      <div className="font-mono text-lg font-bold text-[#E05A3F] tabular-nums">
                        6.3M+
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#14201E]/70">
                        Kafka ML Events
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Micro Coordinates */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#14201E]/25 pt-2.5 font-mono text-[11px] text-[#14201E]/75">
                <span>94.2% Faithfulness · 30/30 CI Tests</span>
                <span className="font-semibold text-[#14201E]">Python · LangGraph · AWS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Capability Strip */}
      <div className="mt-12 border-t border-[#14201E]/25 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-medium text-[#14201E]/75">
          {PROFILE.capabilities.map((cap) => (
            <span key={cap} className="whitespace-nowrap">
              {cap}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

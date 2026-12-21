import { useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import {
  ENGINEERING_PRINCIPLES,
  TRACE_SCENARIOS,
  type TraceScenario,
} from '../data/portfolioData';

export function AgentTraceDemo() {
  const [scenarioId, setScenarioId] = useState<TraceScenario['id']>('hybrid');
  const [visibleSteps, setVisibleSteps] = useState<number>(TRACE_SCENARIOS[0].steps.length);
  const [replaying, setReplaying] = useState(false);

  const scenario = TRACE_SCENARIOS.find((s) => s.id === scenarioId) ?? TRACE_SCENARIOS[0];

  useEffect(() => {
    if (!replaying) return;
    if (visibleSteps >= scenario.steps.length) {
      setReplaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleSteps((prev) => prev + 1);
    }, 360);
    return () => window.clearTimeout(timer);
  }, [replaying, visibleSteps, scenario.steps.length]);

  const handleSelectScenario = (id: TraceScenario['id']) => {
    setScenarioId(id);
    setVisibleSteps(1);
    setReplaying(true);
  };

  const handleReplay = () => {
    setVisibleSteps(1);
    setReplaying(true);
  };

  const isDone = visibleSteps >= scenario.steps.length;

  return (
    /* BENTO ROW 3 (Inverted Ratio): 1-Col Deep Blueprint Indigo Principles + 2-Col Interactive Trace Lab */
    <section id="trace-lab" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left 1 Column: Solid Deep Blueprint Indigo Panel — Engineering Principles */}
      <aside className="lg:col-span-4 border-t-2 border-[#E05A3F] bg-[#182944] p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-3 w-3 bg-[#E05A3F]" />
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC]">
            Engineering notes
          </h2>
        </div>

        <p className="text-xs leading-relaxed text-[#F6F3EC]/75">
          Lessons learned from shipping hybrid RAG, real-time ML pipelines, and multi-tenant backend APIs.
        </p>

        <div className="divide-y divide-[#F6F3EC]/14">
          {ENGINEERING_PRINCIPLES.map((p) => (
            <div key={p.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#E6A23C]">
                <span>{p.index}</span>
                <span>·</span>
                <span>{p.context}</span>
              </div>
              <h3 className="font-editorial text-base font-semibold leading-snug text-[#F6F3EC]">
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#F6F3EC]/70">{p.note}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* Right 2 Columns: Interactive LangGraph Execution Trace Lab */}
      <div className="lg:col-span-8 space-y-6">
        <div className="border-t-2 border-[#E6A23C] pt-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-0 w-0 border-b-[11px] border-l-[11px] border-b-[#E6A23C] border-l-transparent" />
              <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC] sm:text-[28px]">
                Interactive LangGraph trace lab
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#F6F3EC]/55">
              Simulated replay · zero API keys needed
            </span>
          </div>
        </div>

        <div className="border border-[#F6F3EC]/12 bg-[#181D21] p-5 sm:p-6 space-y-5">
          {/* Scenario Picker + Replay */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TRACE_SCENARIOS.map((s) => {
                const active = s.id === scenarioId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectScenario(s.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-2 font-mono text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#E05A3F] bg-[#E05A3F] text-[#F6F3EC]'
                        : 'border-[#F6F3EC]/18 bg-[#111518] text-[#F6F3EC]/80 hover:border-[#E6A23C] hover:text-white'
                    }`}
                  >
                    <Play className="h-3 w-3" />
                    <span>{s.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F6F3EC]/20 bg-[#111518] px-3 py-1.5 font-mono text-xs text-[#F6F3EC]/80 hover:border-[#2DD4A0] hover:text-[#2DD4A0]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay</span>
            </button>
          </div>

          {/* Query + Output */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="border border-[#F6F3EC]/10 bg-[#111518] p-4 md:col-span-5 space-y-4">
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#E6A23C]">
                  Incoming Query
                </div>
                <p className="font-editorial text-base leading-snug text-[#F6F3EC]">
                  &ldquo;{scenario.query}&rdquo;
                </p>
              </div>

              <div className="border-t border-[#F6F3EC]/10 pt-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#F6F3EC]/55">
                    Verified Verdict
                  </span>
                  {isDone ? (
                    <span
                      className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        scenario.badgeTone === 'terracotta'
                          ? 'border-[#E05A3F]/60 bg-[#E05A3F]/15 text-[#F4A261]'
                          : 'border-[#2DD4A0]/50 bg-[#2DD4A0]/12 text-[#2DD4A0]'
                      }`}
                    >
                      {scenario.badgeTone === 'terracotta' ? (
                        <ShieldAlert className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {scenario.badgeText}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-[#E6A23C]">Streaming nodes...</span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-[#F6F3EC]/80">
                  {isDone ? scenario.answer : 'Executing LangGraph state transitions over SSE...'}
                </p>

                {isDone && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {scenario.citations.map((cite) => (
                      <span
                        key={cite}
                        className="border border-[#E6A23C]/40 bg-[#E6A23C]/10 px-2 py-0.5 font-mono text-[10px] text-[#E6A23C]"
                      >
                        {cite}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Step-by-Step Nodes */}
            <div className="border border-[#F6F3EC]/10 bg-[#111518] p-4 md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F6F3EC]/10 pb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#F6F3EC]/60">
                  State Graph Execution
                </span>
                <span className="font-mono text-[11px] text-[#2DD4A0]">{scenario.route}</span>
              </div>

              <div className="space-y-2">
                {scenario.steps.slice(0, visibleSteps).map((step, idx) => {
                  const statusTone =
                    step.statusTone === 'terracotta'
                      ? 'border-[#E05A3F]/55 text-[#F4A261]'
                      : step.statusTone === 'amber'
                        ? 'border-[#E6A23C]/50 text-[#E6A23C]'
                        : 'border-[#2DD4A0]/50 text-[#2DD4A0]';

                  return (
                    <div
                      key={`${scenario.id}-${step.node}`}
                      className="animate-trace-in border border-[#F6F3EC]/10 bg-[#181D21] p-3 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="font-bold text-[#E05A3F]">0{idx + 1}</span>
                          <span className="font-semibold text-[#F6F3EC]">{step.node}</span>
                        </div>
                        <span className={`border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${statusTone}`}>
                          {step.status}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] leading-relaxed text-[#F6F3EC]/70 break-words">
                        {step.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

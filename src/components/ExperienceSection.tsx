import { useState } from 'react';
import { EDUCATION, EXPERIENCE, SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

type FilterCat = 'all' | SkillGroup['category'];

const FILTERS: { id: FilterCat; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'genai', label: 'GenAI' },
  { id: 'ml', label: 'ML' },
  { id: 'backend', label: 'Backend' },
  { id: 'mlops', label: 'MLOps' },
  { id: 'cloud', label: 'AWS' },
];

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCat>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeFilter);

  return (
    /* BENTO ROW 4: 2-Col Experience & Education + 1-Col Deep Warm Espresso Stack Panel */
    <section id="experience" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left 2 Columns: Experience & Education */}
      <div className="lg:col-span-8 space-y-6">
        <div className="border-t-2 border-[#E05A3F] pt-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-3 w-3 bg-[#E05A3F]" />
            <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC] sm:text-[28px]">
              Experience &amp; education
            </h2>
          </div>
        </div>

        {/* Industry Role */}
        <div className="border border-[#F6F3EC]/12 bg-[#181D21] p-6 sm:p-7 space-y-5">
          <div className="flex flex-col justify-between gap-2 border-b border-[#F6F3EC]/10 pb-4 sm:flex-row sm:items-start">
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#F6F3EC]">
                {EXPERIENCE.role}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-[#2DD4A0]">{EXPERIENCE.company}</p>
            </div>
            <div className="font-mono text-xs sm:text-right">
              <div className="text-[#E6A23C]">{EXPERIENCE.period}</div>
              <div className="mt-0.5 text-[#F6F3EC]/55">{EXPERIENCE.location}</div>
            </div>
          </div>

          <ul className="space-y-3 text-[13.5px] leading-relaxed text-[#F6F3EC]/78">
            {EXPERIENCE.bullets.map((b) => (
              <li key={b.lead} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E05A3F]" />
                <span>
                  <strong className="font-semibold text-[#F6F3EC]">{b.lead}: </strong>
                  {b.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Education */}
        <div className="border border-[#F6F3EC]/12 bg-[#181D21] p-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#E6A23C]">
              {EDUCATION.period} · {EDUCATION.location}
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#F6F3EC]">
              {EDUCATION.school}
            </h3>
            <p className="text-sm text-[#F6F3EC]/80">{EDUCATION.degree}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {EDUCATION.focus.map((f) => (
                <span
                  key={f}
                  className="border border-[#F6F3EC]/15 bg-[#111518] px-2.5 py-0.5 font-mono text-[11px] text-[#F6F3EC]/75"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 border border-[#2DD4A0]/40 bg-[#143A30]/60 px-5 py-3.5 text-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#F6F3EC]/65">
              GPA
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-[#2DD4A0] tabular-nums">
              {EDUCATION.gpa}
            </div>
          </div>
        </div>
      </div>

      {/* Right 1 Column: Deep Warm Espresso Solid Panel — Production Stack */}
      <aside id="stack" className="lg:col-span-4 border-t-2 border-[#2DD4A0] bg-[#241E1B] p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-3 w-3 rounded-full bg-[#2DD4A0]" />
          <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#F6F3EC]">
            Production stack
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const active = f.id === activeFilter;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-[#2DD4A0] bg-[#2DD4A0] text-[#111518]'
                    : 'border-[#F6F3EC]/18 bg-[#181412] text-[#F6F3EC]/75 hover:border-[#E6A23C] hover:text-white'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-[#F6F3EC]/12">
          {visibleGroups.map((group) => (
            <div key={group.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#E6A23C]">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#F6F3EC]/12 bg-[#171311] px-2 py-0.5 font-mono text-[11px] text-[#F6F3EC]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}

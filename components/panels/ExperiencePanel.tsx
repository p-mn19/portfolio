"use client";

import { Activity, CheckCircle2, ChevronRight } from "lucide-react";
import { experience, experienceSummary } from "@/data/experience";
import { BulletList, Chip, PanelSection } from "@/components/panels/ui";

export default function ExperiencePanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 04 / Mission Control
        </p>
        <h3 className="text-lg font-semibold text-soft">{experienceSummary.headline}</h3>
      </div>

      {experience.map((mission, index) => (
        <article
          key={mission.id}
          className="border border-cyan/20 bg-ink-950/50 p-4"
        >
          <header className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Activity aria-hidden="true" className="h-4 w-4 text-cyan" />
                <h4 className="text-base font-semibold text-soft">{mission.role}</h4>
              </div>
              <p className="mt-1 text-sm text-ice">{mission.organisation}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ice/70">
                {mission.duration}
              </p>
              <p className="font-mono text-[10px] text-ice/40">{mission.location}</p>
              {mission.current && (
                <span className="mt-1 inline-block border border-cyan/50 bg-cyan/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">
                  Active
                </span>
              )}
            </div>
          </header>

          <p className="mt-3 text-sm leading-relaxed text-soft/85">{mission.summary}</p>

          <div className="mt-4 space-y-4">
            {mission.responsibilities.length > 0 && (
              <PanelSection title="Responsibilities">
                <BulletList items={mission.responsibilities} />
              </PanelSection>
            )}

            {mission.contributions.length > 0 && (
              <PanelSection title="Key contributions">
                <BulletList items={mission.contributions} />
              </PanelSection>
            )}

            <PanelSection title="Outcomes">
              <ul className="space-y-2">
                {mission.outcomes.map((outcome, i) => (
                  <li key={i} className="flex gap-2 text-sm text-soft/85">
                    <ChevronRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </PanelSection>

            <PanelSection title="Stack">
              <div className="flex flex-wrap gap-2">
                {mission.technologies.map((tech, i) => (
                  <Chip key={i}>{tech}</Chip>
                ))}
              </div>
            </PanelSection>
          </div>

          <p className="mt-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/40">
            <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
            Log {String(index + 1).padStart(2, "0")} archived
          </p>
        </article>
      ))}

      <p className="border-t border-cyan/15 pt-4 font-mono text-[10px] leading-relaxed tracking-wide text-ice/40">
        {experienceSummary.note}
      </p>
    </div>
  );
}

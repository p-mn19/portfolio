"use client";

import { Award, BadgeCheck, Star, Trophy, Users } from "lucide-react";
import { achievements, achievementsSummary } from "@/data/achievements";
import { PanelSection } from "@/components/panels/ui";

const TYPE_ICON = {
  certification: BadgeCheck,
  extracurricular: Users,
  hackathon: Trophy,
  award: Award,
  academic: Star,
  other: Star,
} as const;

const TYPE_LABEL = {
  certification: "Certification",
  extracurricular: "Extracurricular",
  hackathon: "Hackathon",
  award: "Award",
  academic: "Academic",
  other: "Recognition",
} as const;

export default function AchievementsPanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 06 / Achievement
        </p>
        <h3 className="text-lg font-semibold text-soft">{achievementsSummary.headline}</h3>
        <p className="mt-1 text-xs text-ice/60">
          {achievements.length} items collected on this visit.
        </p>
      </div>

      <PanelSection title="Collected artefacts" hint="star cache">
        <ul className="grid gap-3 sm:grid-cols-2">
          {achievements.map((achievement, index) => {
            const Icon = TYPE_ICON[achievement.type];
            return (
              <li
                key={achievement.id}
                className="relative overflow-hidden border border-cyan/25 bg-gradient-to-br from-electric/15 to-ink-950/70 p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-cyan/40 bg-ink-950/70">
                    <Icon aria-hidden="true" className="h-5 w-5 text-cyan" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan/70">
                      {TYPE_LABEL[achievement.type]} · {achievement.year}
                    </p>
                    <h4 className="mt-1 text-sm font-semibold text-soft">{achievement.title}</h4>
                    <p className="mt-0.5 text-xs text-ice/70">{achievement.issuer}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-soft/75">{achievement.detail}</p>
                {achievement.url && (
                  <a
                    href={achievement.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-cyan underline decoration-cyan/40 underline-offset-2 hover:text-soft"
                  >
                    View credential
                  </a>
                )}
                <span className="absolute right-2 top-2 font-mono text-[9px] tracking-[0.2em] text-ice/30">
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </li>
            );
          })}
        </ul>
      </PanelSection>

      <p className="border-t border-cyan/15 pt-4 font-mono text-[10px] leading-relaxed tracking-wide text-ice/40">
        {achievementsSummary.note}
      </p>
    </div>
  );
}

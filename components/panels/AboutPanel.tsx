"use client";

import { Compass, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { Chip, PanelSection } from "@/components/panels/ui";

export default function AboutPanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 01 / Origin
        </p>
        <h3 className="text-lg font-semibold leading-snug text-soft">
          {profile.about.headline}
        </h3>
      </div>

      <PanelSection title="Introduction">
        <div className="space-y-3 text-sm leading-relaxed text-soft/85">
          {profile.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </PanelSection>

      <PanelSection title="Interests">
        <div className="flex flex-wrap gap-2">
          {profile.about.interests.map((interest, index) => (
            <Chip key={index}>{interest}</Chip>
          ))}
        </div>
      </PanelSection>

      <PanelSection title="Current focus">
        <p className="flex gap-2 text-sm leading-relaxed text-soft/85">
          <Sparkles aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
          <span>{profile.about.personal}</span>
        </p>
      </PanelSection>

      <div className="flex items-center gap-2 border-t border-cyan/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/40">
        <Compass aria-hidden="true" className="h-3.5 w-3.5" />
        Origin Planet // coordinates logged
      </div>
    </div>
  );
}

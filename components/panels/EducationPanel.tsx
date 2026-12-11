"use client";

import { GraduationCap, Orbit } from "lucide-react";
import { education, educationSummary } from "@/data/education";
import { BulletList, Chip, DataRow, PanelSection } from "@/components/panels/ui";

export default function EducationPanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 02 / Knowledge
        </p>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-soft">
          <GraduationCap aria-hidden="true" className="h-5 w-5 text-cyan" />
          {educationSummary.headline}
        </h3>
      </div>

      {education.map((entry, index) => (
        <PanelSection key={index} title="Academic record">
          <div className="rounded-sm border border-cyan/20 bg-ink-950/50 p-4">
            <h4 className="text-base font-semibold text-soft">{entry.institution}</h4>
            <p className="mt-1 text-sm text-ice">
              {entry.degree} — {entry.specialization}
            </p>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <DataRow label="Duration" value={entry.duration} />
              <DataRow label="Graduation" value={entry.graduationYear} />
              <DataRow label="Grade" value={entry.grade} />
              <DataRow label="Location" value={entry.location} />
            </div>
          </div>
        </PanelSection>
      ))}

      <PanelSection title="Coursework" hint="relevant modules">
        <div className="flex flex-wrap gap-2">
          {education[0]?.coursework.map((course, index) => (
            <Chip key={index}>{course}</Chip>
          ))}
        </div>
      </PanelSection>

      {(education[0]?.achievements.length ?? 0) > 0 && (
        <PanelSection title="Academic achievements">
          <BulletList items={education[0]?.achievements ?? []} />
        </PanelSection>
      )}

      <div className="flex items-center gap-2 border-t border-cyan/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/40">
        <Orbit aria-hidden="true" className="h-3.5 w-3.5" />
        {educationSummary.note}
      </div>
    </div>
  );
}

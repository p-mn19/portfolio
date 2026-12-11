"use client";

import { useState } from "react";
import {
  Brain,
  Code2,
  Database,
  Glasses,
  LayoutTemplate,
  Server,
  Wrench,
} from "lucide-react";
import { skillCategories, skillsSummary } from "@/data/skills";
import { PanelSection } from "@/components/panels/ui";

const ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  brain: Brain,
  tools: Wrench,
  vr: Glasses,
} as const;

export default function SkillsPanel() {
  const [activeId, setActiveId] = useState(skillCategories[0]?.id ?? "languages");
  const active = skillCategories.find((category) => category.id === activeId) ?? skillCategories[0];

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 03 / Technology
        </p>
        <h3 className="text-lg font-semibold text-soft">{skillsSummary.headline}</h3>
      </div>

      <PanelSection title="Systems" hint="select a category">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,240px)_1fr]">
          <div role="tablist" aria-label="Skill categories" className="flex flex-col gap-1.5">
            {skillCategories.map((category) => {
              const Icon = ICONS[category.icon];
              const selected = category.id === active?.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`skill-panel-${category.id}`}
                  id={`skill-tab-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={`flex items-center justify-between gap-2 border px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "border-cyan/60 bg-electric/20 text-soft"
                      : "border-cyan/15 bg-ink-950/40 text-ice/75 hover:border-cyan/40 hover:text-soft"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
                    {category.name}
                  </span>
                  <span className="font-mono text-[10px] text-ice/40">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {active && (
            <div
              id={`skill-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${active.id}`}
              className="min-h-[150px] border border-cyan/20 bg-ink-950/50 p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice/50">
                {active.blurb}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {active.skills.map((skill, index) => (
                  <li
                    key={index}
                    className="border border-cyan/25 bg-electric/10 px-2.5 py-1.5 text-xs text-soft"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </PanelSection>

      <p className="border-t border-cyan/15 pt-4 font-mono text-[10px] leading-relaxed tracking-wide text-ice/40">
        {skillsSummary.note}
      </p>
    </div>
  );
}

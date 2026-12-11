"use client";

import { useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  Github,
  Rocket,
  Satellite,
} from "lucide-react";
import { projects, projectsSummary } from "@/data/projects";
import { BulletList, Chip, PanelSection } from "@/components/panels/ui";

export default function ProjectsPanel() {
  const [openId, setOpenId] = useState<string | null>(projects[0]?.id ?? null);

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 05 / Innovation
        </p>
        <h3 className="text-lg font-semibold text-soft">{projectsSummary.headline}</h3>
        <p className="mt-1 text-xs text-ice/60">
          {projects.length} mini-worlds in orbit. Select one to expand its log.
        </p>
      </div>

      <div className="space-y-3">
        {projects.map((project, index) => {
          const open = openId === project.id;
          return (
            <article key={project.id} className="border border-cyan/20 bg-ink-950/50">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : project.id)}
                aria-expanded={open}
                aria-controls={`project-${project.id}`}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-electric/10"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center border"
                  style={{
                    borderColor: `${project.accent}66`,
                    backgroundColor: `${project.accent}1A`,
                  }}
                >
                  {index % 2 === 0 ? (
                    <Rocket aria-hidden="true" className="h-4 w-4" style={{ color: project.accent }} />
                  ) : (
                    <Satellite aria-hidden="true" className="h-4 w-4" style={{ color: project.accent }} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-soft">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-ice/65">
                    {project.shortDescription}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-cyan transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open && (
                <div id={`project-${project.id}`} className="space-y-4 border-t border-cyan/15 px-4 py-4">
                  <PanelSection title="Problem">
                    <p className="text-sm leading-relaxed text-soft/85">{project.problem}</p>
                  </PanelSection>

                  <PanelSection title="Key features">
                    <BulletList items={project.features} />
                  </PanelSection>

                  <PanelSection title="My contribution">
                    <p className="text-sm leading-relaxed text-soft/85">{project.contribution}</p>
                  </PanelSection>

                  <PanelSection title="Technologies">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Chip key={i}>{tech}</Chip>
                      ))}
                    </div>
                  </PanelSection>

                  {(project.repoUrl || project.demoUrl) && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-cyan/40 bg-electric/15 px-3 py-1.5 text-xs text-soft transition-colors hover:border-cyan hover:bg-electric/25"
                        >
                          <Github aria-hidden="true" className="h-3.5 w-3.5" />
                          Source code
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-cyan/40 bg-electric/15 px-3 py-1.5 text-xs text-soft transition-colors hover:border-cyan hover:bg-electric/25"
                        >
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                          Live demo
                        </a>
                      )}
                    </div>
                  )}

                  {!project.repoUrl && !project.demoUrl && (
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ice/35">
                      No public link provided
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="border-t border-cyan/15 pt-4 font-mono text-[10px] leading-relaxed tracking-wide text-ice/40">
        {projectsSummary.note}
      </p>
    </div>
  );
}

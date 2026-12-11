import { Download } from "lucide-react";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { education, educationSummary } from "@/data/education";
import { skillCategories, skillsSummary } from "@/data/skills";
import { experience, experienceSummary } from "@/data/experience";
import { projects, projectsSummary } from "@/data/projects";
import { achievements, achievementsSummary } from "@/data/achievements";
import { contactIntro, contacts } from "@/data/contacts";
import PixelText from "@/components/PixelText";
import { IntroLink } from "@/components/IntroLink";

export const metadata: Metadata = {
  title: "Resume — Poornima Menon",
  description: "Readable, accessible resume of Poornima Menon.",
};

const NAV = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-cyan/15 py-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center border border-cyan/40 font-mono text-xs text-cyan">
          {String(index).padStart(2, "0")}
        </span>
        <PixelText text={title.toUpperCase()} scale={2} color="#E0F2FE" as="h2" />
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan/80">{children}</h3>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <li
          key={index}
          className="border border-cyan/25 bg-electric/10 px-2.5 py-1 text-sm text-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <div className="starfield-fallback fixed inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-5 py-10 sm:px-8">
        <div className="mb-4">
          <IntroLink label="Back to intro" />
        </div>

        <header className="border border-cyan/25 bg-ink-900/70 p-6 backdrop-blur-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <PixelText text="POORNIMA MENON" scale={3} color="#E0F2FE" glow as="h1" />
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ice/80">
                {profile.subtitle}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-soft/70">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={profile.resume.pdfPath}
                download={profile.resume.fileName}
                className="inline-flex items-center justify-center gap-2 border-2 border-cyan bg-electric px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-electric/80"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download resume PDF
              </a>
              <IntroLink variant="button" icon="play" label="Play the space game" />
            </div>
          </div>

          <nav aria-label="Resume sections" className="mt-6 border-t border-cyan/15 pt-4">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-ice/60 underline decoration-cyan/20 underline-offset-4 hover:text-soft hover:decoration-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="mt-2">
          <Section id="about" index={1} title="About">
            <p className="text-base leading-relaxed text-soft/85">{profile.about.headline}</p>
            {profile.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm leading-relaxed text-soft/75">
                {paragraph}
              </p>
            ))}
            <div>
              <Heading>Professional interests</Heading>
              <div className="mt-2">
                <Chips items={profile.about.interests} />
              </div>
            </div>
            <div>
              <Heading>Personal</Heading>
              <p className="mt-2 text-sm leading-relaxed text-soft/75">{profile.about.personal}</p>
            </div>
          </Section>

          <Section id="education" index={2} title="Education">
            <p className="text-sm text-ice/70">{educationSummary.note}</p>
            {education.map((entry, index) => (
              <article key={index} className="border border-cyan/20 bg-ink-900/60 p-5">
                <h3 className="text-lg font-semibold text-soft">{entry.institution}</h3>
                <p className="mt-1 text-sm text-ice">
                  {entry.degree} — {entry.specialization}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                  {[
                    ["Duration", entry.duration],
                    ["Graduation", entry.graduationYear],
                    ["Grade", entry.grade],
                    ["Location", entry.location],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ice/50">
                        {label}
                      </dt>
                      <dd className="mt-1 text-soft/85">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5">
                  <Heading>Relevant coursework</Heading>
                  <div className="mt-2">
                    <Chips items={entry.coursework} />
                  </div>
                </div>
                <div className="mt-5">
                  <Heading>Academic achievements</Heading>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-soft/80">
                    {entry.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </Section>

          <Section id="skills" index={3} title="Skills">
            <p className="text-sm text-ice/70">{skillsSummary.note}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillCategories.map((category) => (
                <div key={category.id} className="border border-cyan/20 bg-ink-900/60 p-4">
                  <Heading>{category.name}</Heading>
                  <p className="mt-1 text-xs text-ice/60">{category.blurb}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {category.skills.map((skill, index) => (
                      <li
                        key={index}
                        className="border border-cyan/20 bg-electric/10 px-2 py-1 text-xs text-soft"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section id="experience" index={4} title="Experience">
            <p className="text-sm text-ice/70">{experienceSummary.note}</p>
            {experience.map((mission) => (
              <article key={mission.id} className="border border-cyan/20 bg-ink-900/60 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-soft">{mission.role}</h3>
                    <p className="text-sm text-ice">{mission.organisation}</p>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ice/60">
                    {mission.duration} · {mission.location}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-soft/80">{mission.summary}</p>

                {[
                  ["Responsibilities", mission.responsibilities],
                  ["Key contributions", mission.contributions],
                  ["Measurable outcomes", mission.outcomes],
                ].map(([label, items]) => (
                  <div key={label as string} className="mt-4">
                    <Heading>{label as string}</Heading>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-soft/80">
                      {(items as string[]).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="mt-4">
                  <Heading>Technologies</Heading>
                  <div className="mt-2">
                    <Chips items={mission.technologies} />
                  </div>
                </div>
              </article>
            ))}
          </Section>

          <Section id="projects" index={5} title="Projects">
            <p className="text-sm text-ice/70">{projectsSummary.note}</p>
            {projects.map((project) => (
              <article key={project.id} className="border border-cyan/20 bg-ink-900/60 p-5">
                <h3 className="text-lg font-semibold text-soft">{project.name}</h3>
                <p className="mt-1 text-sm text-ice/80">{project.shortDescription}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Heading>Problem</Heading>
                    <p className="mt-1 text-sm text-soft/80">{project.problem}</p>
                  </div>
                  <div>
                    <Heading>My contribution</Heading>
                    <p className="mt-1 text-sm text-soft/80">{project.contribution}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <Heading>Key features</Heading>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-soft/80">
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <Heading>Technologies</Heading>
                  <div className="mt-2">
                    <Chips items={project.technologies} />
                  </div>
                </div>

                {(project.repoUrl || project.demoUrl) && (
                  <div className="mt-4 flex flex-wrap gap-3 text-sm">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan underline underline-offset-4"
                      >
                        Source code
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan underline underline-offset-4"
                      >
                        Live demo
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </Section>

          <Section id="achievements" index={6} title="Achievements">
            <p className="text-sm text-ice/70">{achievementsSummary.note}</p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {achievements.map((achievement) => (
                <li key={achievement.id} className="border border-cyan/20 bg-ink-900/60 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan/70">
                    {achievement.type} · {achievement.year}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-soft">{achievement.title}</h3>
                  <p className="text-sm text-ice/75">{achievement.issuer}</p>
                  <p className="mt-2 text-sm text-soft/70">{achievement.detail}</p>
                  {achievement.url && (
                    <a
                      href={achievement.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-cyan underline underline-offset-4"
                    >
                      View credential
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="contact" index={7} title="Contact">
            <p className="text-base leading-relaxed text-soft/85">{contactIntro.body}</p>
            <p className="text-sm text-ice/70">{contactIntro.availability}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {contacts.map((channel) => (
                <li
                  key={channel.id}
                  className="flex items-baseline justify-between gap-3 border border-cyan/20 bg-ink-900/60 px-4 py-3"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/55">
                    {channel.label}
                  </span>
                  {channel.url ? (
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-cyan underline underline-offset-4"
                    >
                      {channel.value ?? channel.url}
                    </a>
                  ) : (
                    <span className="text-sm text-soft/80">{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-cyan/15 py-8">
          <IntroLink variant="footer" label="Back to intro" />
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ice/35">
            {profile.name} · {profile.subtitle}
          </p>
        </footer>
      </div>
    </div>
  );
}

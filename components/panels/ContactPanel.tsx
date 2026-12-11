"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Radio,
} from "lucide-react";
import { contactIntro, contacts } from "@/data/contacts";
import { PanelSection } from "@/components/panels/ui";

const ICONS = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  globe: Globe,
  twitter: ArrowUpRight,
  phone: Phone,
} as const;

export default function ContactPanel() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = async (id: string, value: string | null) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan/70">
          Log 07 / Communication Hub
        </p>
        <h3 className="text-lg font-semibold text-soft">{contactIntro.headline}</h3>
        <p className="mt-2 text-sm leading-relaxed text-soft/85">{contactIntro.body}</p>
      </div>

      <PanelSection title="Channels" hint="links open in a new tab">
        <ul className="space-y-2">
          {contacts.map((channel) => {
            const Icon = ICONS[channel.icon];
            const copied = copiedId === channel.id;
            return (
              <li
                key={channel.id}
                className="flex items-center gap-3 border border-cyan/20 bg-ink-950/50 px-3 py-2.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-cyan/30 bg-electric/10">
                  <Icon aria-hidden="true" className="h-4 w-4 text-cyan" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ice/50">
                    {channel.label}
                  </p>
                  {channel.url ? (
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 truncate text-sm text-soft hover:text-cyan"
                    >
                      <span className="truncate">{channel.value ?? channel.url}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-cyan" />
                    </a>
                  ) : (
                    <p className="truncate text-sm text-soft/80">{channel.value}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => copy(channel.id, channel.value ?? channel.url)}
                  aria-label={`Copy ${channel.label}`}
                  className="grid h-8 w-8 shrink-0 place-items-center border border-cyan/25 text-ice/70 transition-colors hover:border-cyan/60 hover:text-soft"
                >
                  {copied ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/35">
          Status: {contactIntro.availability}
        </p>
      </PanelSection>

      <div className="flex items-center gap-2 border-t border-cyan/15 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/40">
        <Radio aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
        Beacon transmitting // end of transmission
      </div>
    </div>
  );
}

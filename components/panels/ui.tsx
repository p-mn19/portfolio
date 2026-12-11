"use client";

import type { ReactNode } from "react";
import PixelText from "@/components/PixelText";

export function PanelSection({
  title,
  children,
  hint,
}: {
  title: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <section className="border-t border-cyan/15 pt-5 first:border-0 first:pt-0">
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <PixelText
          text={title.toUpperCase()}
          scale={2}
          className="text-cyan"
          color="#38BDF8"
        />
        {hint && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/50">
            {hint}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-cyan/25 bg-electric/10 px-2 py-1 font-mono text-[11px] tracking-wide text-ice">
      {children}
    </span>
  );
}

export function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-l border-cyan/25 pl-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/50">
        {label}
      </span>
      <span className="text-sm text-soft">{value}</span>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="flex gap-2.5 text-sm leading-relaxed text-soft/85">
          <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 bg-cyan" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function MonoLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice/60">
      {children}
    </span>
  );
}

export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 border-l-2 border-electric/50 bg-electric/5 px-3 py-2 font-mono text-[10px] leading-relaxed tracking-wide text-ice/60">
      {children}
    </p>
  );
}

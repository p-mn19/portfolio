"use client";

import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { useGameStore } from "@/store/gameStore";

const STYLES = {
  ghost:
    "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/60 underline decoration-cyan/30 underline-offset-4 transition-colors hover:text-soft hover:decoration-cyan",
  button:
    "inline-flex items-center justify-center gap-2 border border-cyan/35 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/80 transition-colors hover:border-cyan hover:text-soft",
  footer:
    "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ice/60 hover:text-soft",
} as const;

export function IntroLink({
  label,
  variant = "ghost",
  icon = "back",
  className = "",
}: {
  label: string;
  variant?: keyof typeof STYLES;
  icon?: "back" | "play";
  className?: string;
}) {
  const exitToIntro = useGameStore((state) => state.exitToIntro);
  const Icon = icon === "play" ? Gamepad2 : ArrowLeft;

  return (
    <Link
      href="/"
      onClick={exitToIntro}
      className={`${STYLES[variant]} ${className}`.trim()}
    >
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {label}
    </Link>
  );
}

export default IntroLink;

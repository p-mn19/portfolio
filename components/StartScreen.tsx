"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Rocket } from "lucide-react";
import { profile } from "@/data/profile";
import { audio } from "@/lib/audio";
import PixelText from "@/components/PixelText";
import PixelShip from "@/components/PixelShip";

export function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.section
      key="start-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-y-auto bg-ink-950/55 px-4 py-10 backdrop-blur-[1px]"
      aria-label="Start screen"
    >
      <div className="starfield-fallback pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(37,99,235,0.28), rgba(5,11,30,0.85) 62%)",
        }}
        aria-hidden="true"
      />

      <div className="relative flex w-full max-w-2xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <PixelShip size={150} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-5"
        >
          <div className="hidden sm:block">
            <PixelText text="POORNIMA MENON" scale={4} color="#E0F2FE" glow as="h1" />
          </div>
          <div className="sm:hidden">
            <PixelText text="POORNIMA MENON" scale={3} color="#E0F2FE" glow as="h1" />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-ice/80 sm:text-xs">
            Software Developer | AI Engineer
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-7 max-w-md"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            {profile.intro.welcome}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-soft/75 sm:text-base">
            {profile.intro.body}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.45 }}
          className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={() => {
              audio.unlock();
              audio.play("open");
              onStart();
            }}
            className="group inline-flex items-center justify-center gap-2 border-2 border-cyan bg-electric px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-all hover:border-soft hover:bg-electric/80 focus-visible:border-soft"
            style={{ boxShadow: "0 0 26px rgba(37,99,235,0.55)" }}
          >
            <Rocket aria-hidden="true" className="h-4 w-4" />
            Start exploring
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </button>

          <Link
            href="/resume"
            className="inline-flex items-center justify-center gap-2 border-2 border-cyan/40 bg-ink-900/80 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-soft transition-colors hover:border-cyan hover:bg-electric/25"
          >
            <FileText aria-hidden="true" className="h-4 w-4 text-cyan" />
            View resume
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ice/45">
            WASD move · Shift boost · E interact · M map
          </p>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ice/60 underline decoration-cyan/30 underline-offset-4 transition-colors hover:text-soft hover:decoration-cyan"
          >
            <FileText aria-hidden="true" className="h-3 w-3" />
            Skip the game — read the resume
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default StartScreen;

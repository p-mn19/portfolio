"use client";

import { Download } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * Downloads the uploaded resume PDF from /public/Poornima_resume.pdf.
 * Replace that file — this button keeps working with the same file name.
 */
export function ResumeButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={profile.resume.pdfPath}
      download={profile.resume.fileName}
      className={`inline-flex items-center gap-2 border border-cyan/45 bg-ink-900/80 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-soft transition-colors hover:border-cyan hover:bg-electric/25 ${className}`}
    >
      <Download aria-hidden="true" className="h-3.5 w-3.5 text-cyan" />
      Resume
      <span className="sr-only">(download PDF)</span>
    </a>
  );
}

export default ResumeButton;

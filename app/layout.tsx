import type { Metadata, Viewport } from "next";
// @ts-ignore - CSS imports are handled by Next.js and do not require a named export.
import "./globals.css";

export const metadata: Metadata = {
  title: "Poornima Menon - Software Developer | AI Engineer",
  description:
    "An explorable universe portfolio. Fly a pixel-art spaceship through seven planets to discover Poornima Menon's skills, projects, experience and contact details.",
  applicationName: "Poornima Universe",
};

export const viewport: Viewport = {
  themeColor: "#050B1E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink-950 text-soft antialiased">
        {children}
      </body>
    </html>
  );
}

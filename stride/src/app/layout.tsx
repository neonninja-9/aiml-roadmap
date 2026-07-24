import type { Metadata } from "next";
import { Libre_Caslon_Text, DM_Sans, JetBrains_Mono, Caveat, Bodoni_Moda } from "next/font/google";
import "./globals.css";

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chronicle Journal",
  description: "A beautifully kept paper journal that happens to be digital — track goals, milestones, and reflections.",
};

import { RootAppShell } from "@/components/layout/RootAppShell";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreCaslon.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${caveat.variable} ${bodoniModa.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col text-body-md bg-paper-50 text-on-surface">
        <RootAppShell>{children}</RootAppShell>
      </body>
    </html>
  );
}

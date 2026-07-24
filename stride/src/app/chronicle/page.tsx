"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

/**
 * Chronicle landing / marketing page — "The Journey Unfolds"
 * A standalone editorial page (no AppShell sidebar) with scroll-reveal animations.
 */
export default function ChronicleLandingPage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        }
      },
      { threshold: 0.15 }
    );

    const els = document.querySelectorAll(".reveal-up, .slide-in-right, .slide-in-left, .stamp-reveal");
    for (const el of els) observerRef.current.observe(el);

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-paper-50 text-on-surface overflow-x-hidden">
      {/* ── Fixed Nav ── */}
      <header className="fixed top-0 w-full z-40 bg-paper-50/90 backdrop-blur-sm border-b border-surface-variant transition-transform duration-300">
        <div className="flex justify-between items-center w-full px-8 md:px-16 py-3 max-w-[1180px] mx-auto">
          <span className="text-headline-sm font-bold text-primary tracking-tight">Chronicle</span>
          <Link
            href="/"
            className="font-mono-label text-label-mono text-primary border border-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-paper-50 transition-colors"
          >
            Open App
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="relative z-10 w-full max-w-[1180px] mx-auto px-4 md:px-16">
        <section className="min-h-screen flex flex-col justify-center items-center text-center pt-24 pb-24">
          <h1 className="editorial-title text-6xl md:text-8xl text-primary leading-tight mb-8 reveal-up max-w-4xl tracking-tight">
            Chronicle: <br />
            <span className="text-surface-tint font-light italic font-hand">
              The Journal for Your Journey.
            </span>
          </h1>
          <p
            className="text-body-lg text-on-surface-variant max-w-2xl mb-12 reveal-up"
            style={{ transitionDelay: "200ms" }}
          >
            A digital artifact designed for the intentional mind. Reject the sterile dashboards
            of modern tools and embrace a tactile space where your vision unfolds naturally.
          </p>
          <div className="reveal-up" style={{ transitionDelay: "400ms" }}>
            <a
              href="#explore"
              className="inline-flex items-center gap-2 bg-primary text-paper-50 font-mono-label text-label-mono px-8 py-4 rounded-lg hover:opacity-90 transition-all shadow-md hover:shadow-lg hover:-translate-y-1"
            >
              Begin Your Chronicle
              <MaterialIcon icon="arrow_downward" size="sm" />
            </a>
          </div>
        </section>

        {/* ── Section 1: Vision Wall ── */}
        <section className="py-24 overflow-hidden" id="explore">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="editorial-title text-4xl md:text-5xl text-primary mb-6 reveal-up">
                From Vision to Reality.
              </h2>
              <p className="text-body-md text-on-surface-variant mb-6 reveal-up">
                Pin your aspirations to a digital board that feels real. Curate your
                inspiration, organize your thoughts, and build a visual roadmap that
                grounds your daily efforts.
              </p>
              <ul className="space-y-4 font-mono-label text-label-mono text-surface-tint">
                <li className="flex items-center gap-3 reveal-up" style={{ transitionDelay: "100ms" }}>
                  <MaterialIcon icon="push_pin" className="text-accent-rust" size="md" />
                  Infinite Canvas
                </li>
                <li className="flex items-center gap-3 reveal-up" style={{ transitionDelay: "200ms" }}>
                  <MaterialIcon icon="photo_library" className="text-accent-mustard" size="md" />
                  Tactile Moodboards
                </li>
                <li className="flex items-center gap-3 reveal-up" style={{ transitionDelay: "300ms" }}>
                  <MaterialIcon icon="architecture" className="text-accent-teal" size="md" />
                  Structural Clarity
                </li>
              </ul>
            </div>

            {/* Floating index cards */}
            <div className="md:w-1/2 relative min-h-[500px] w-full">
              {/* Card: Q3 Ambitions */}
              <div className="absolute top-10 right-0 w-64 bg-paper-100 rounded-lg p-4 card-shadow border border-surface-variant slide-in-right z-20 rotate-3">
                <div className="washi-tape -top-3 left-1/2 -translate-x-1/2 w-20 h-6 -rotate-1" />
                <h3 className="text-headline-sm text-primary mb-2 mt-4">Q3 Ambitions</h3>
                <p className="text-body-md text-on-surface-variant text-sm line-clamp-3">
                  Expand the digital footprint while maintaining analog roots. Focus on
                  deep work over shallow tasks.
                </p>
              </div>

              {/* Card: Design Ethics */}
              <div className="absolute top-40 left-0 w-56 bg-paper-100 rounded-lg p-4 card-shadow border border-surface-variant slide-in-left z-10 -rotate-2">
                <div className="washi-tape -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-accent-rust/20 border-accent-rust/30" />
                <h3 className="text-headline-sm text-primary mb-2 mt-4">Design Ethics</h3>
                <ul className="font-hand text-handwritten text-secondary space-y-2 mt-4 leading-tight">
                  <li>- Honest materials</li>
                  <li>- Calm interfaces</li>
                  <li>- Respect user focus</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 2: Goals Board ── */}
        <section className="py-24 border-t border-surface-variant/50">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="editorial-title text-4xl md:text-5xl text-primary mb-6 reveal-up">
              Structure without Sterility.
            </h2>
            <p className="text-body-md text-on-surface-variant reveal-up">
              Track progress organically. Our index-card methodology provides tangible boundaries
              without the anxiety of clinical progress bars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-paper-100 card-shadow border border-surface-variant rounded-lg p-6 relative reveal-up hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-accent-mustard rounded-l-lg opacity-80" />
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-headline-sm text-primary pl-4">Write Manifesto</h3>
                <span className="font-mono-label text-label-mono text-surface-tint text-xs bg-surface-container px-2 py-1 rounded">
                  Q1 Goal
                </span>
              </div>
              <div className="pl-4">
                <div className="w-full h-2 bg-surface-variant rounded-full mb-2 overflow-hidden">
                  <div className="h-full bg-accent-mustard w-[65%] rounded-full opacity-80" />
                </div>
                <div className="flex justify-between font-mono-label text-label-mono text-surface-tint text-xs">
                  <span>Progress</span>
                  <span>65%</span>
                </div>
              </div>
              <div className="mt-6 pl-4 font-hand text-handwritten text-on-surface-variant">
                Drafting chapter 2. Needs more focus on tactile metaphors.
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="bg-paper-100 card-shadow border border-surface-variant rounded-lg p-6 relative reveal-up translate-y-8 hover:translate-y-6 transition-transform duration-300"
              style={{ transitionDelay: "150ms" }}
            >
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-accent-teal rounded-l-lg opacity-80" />
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-headline-sm text-primary pl-4">Launch Site</h3>
                <span className="font-mono-label text-label-mono text-surface-tint text-xs bg-surface-container px-2 py-1 rounded">
                  Priority
                </span>
              </div>
              <div className="pl-4">
                <div className="w-full h-2 bg-surface-variant rounded-full mb-2 overflow-hidden">
                  <div className="h-full bg-accent-teal w-[90%] rounded-full opacity-80" />
                </div>
                <div className="flex justify-between font-mono-label text-label-mono text-surface-tint text-xs">
                  <span>Progress</span>
                  <span>90%</span>
                </div>
              </div>
              <div className="mt-6 pl-4 font-hand text-handwritten text-on-surface-variant">
                Final review of the animation assets.
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="bg-paper-100 card-shadow border border-surface-variant rounded-lg p-6 relative reveal-up -translate-y-4 hover:-translate-y-6 transition-transform duration-300"
              style={{ transitionDelay: "300ms" }}
            >
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-accent-plum rounded-l-lg opacity-80" />
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-headline-sm text-primary pl-4">Read 12 Books</h3>
                <span className="font-mono-label text-label-mono text-surface-tint text-xs bg-surface-container px-2 py-1 rounded">
                  Habit
                </span>
              </div>
              <div className="pl-4">
                <div className="w-full h-2 bg-surface-variant rounded-full mb-2 overflow-hidden">
                  <div className="h-full bg-accent-plum w-[25%] rounded-full opacity-80" />
                </div>
                <div className="flex justify-between font-mono-label text-label-mono text-surface-tint text-xs">
                  <span>Progress</span>
                  <span>25%</span>
                </div>
              </div>
              <div className="mt-6 pl-4 font-hand text-handwritten text-on-surface-variant">
                Currently reading &apos;The Shape of Design&apos;.
              </div>
            </div>
          </div>
        </section>

        {/* ── Section 3: Journal Reflection ── */}
        <section className="py-24 border-t border-surface-variant/50">
          <div className="flex flex-col-reverse md:flex-row gap-16 items-center">
            {/* Journal preview card */}
            <div className="md:w-1/2 relative w-full flex justify-center">
              <div className="w-full max-w-md bg-paper-50 border border-surface-variant rounded shadow-md p-8 relative reveal-up -rotate-1">
                {/* Lined paper */}
                <div
                  className="absolute inset-0 z-0 opacity-10 rounded"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(transparent, transparent 31px, #1d1b1a 31px, #1d1b1a 32px)",
                    backgroundPosition: "0 40px",
                  }}
                />
                <div className="relative z-10">
                  <div className="font-mono-label text-label-mono text-surface-tint mb-6">
                    October 24th, 2023
                  </div>
                  <h3 className="text-headline-md text-primary mb-4 leading-tight">
                    Clarity through constraints
                  </h3>
                  <p className="text-body-md text-on-surface mb-4 leading-relaxed">
                    Today I realized that giving myself fewer options actually increased my output.
                    The infinite canvas is paralyzing. By setting strict parameters for the morning
                    session, I bypassed the usual friction.
                  </p>
                  <p className="font-hand text-handwritten text-secondary mt-8 mb-4">
                    Note to self: establish &apos;container&apos; rules for tomorrow.
                  </p>
                </div>
                {/* REVIEWED stamp */}
                <div
                  className="absolute bottom-6 right-6 w-24 h-24 border-4 border-stamp-red rounded-full flex items-center justify-center text-stamp-red font-bold text-sm stamp-reveal z-20 mix-blend-multiply opacity-80 select-none pointer-events-none"
                  style={{ transform: "rotate(-15deg)" }}
                >
                  <div className="border-y-2 border-stamp-red w-full text-center py-1 uppercase tracking-widest">
                    Reviewed
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/2">
              <h2 className="editorial-title text-4xl md:text-5xl text-primary mb-6 reveal-up">
                Reflection as a Ritual.
              </h2>
              <p className="text-body-md text-on-surface-variant mb-6 reveal-up">
                Your roadmap isn&apos;t just about looking forward. The daily journal connects your
                long-term vision to your daily reality, creating a persistent record of your growth.
              </p>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 text-primary font-mono-label text-label-mono border-b border-primary pb-1 hover:text-surface-tint hover:border-surface-tint transition-colors reveal-up"
                style={{ transitionDelay: "200ms" }}
              >
                View Journal Entry Example
                <MaterialIcon icon="open_in_new" size="sm" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer CTA ── */}
      <footer className="bg-primary text-paper-50 py-24 relative overflow-hidden mt-12 border-t-8 border-accent-rust">
        {/* Crosshatch pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=\")",
          }}
        />
        <div className="max-w-[1180px] mx-auto px-8 md:px-16 text-center relative z-10">
          <h2 className="editorial-title text-5xl md:text-7xl mb-8 text-paper-100 reveal-up">
            Start Your Roadmap
          </h2>
          <p
            className="text-body-lg text-surface-dim max-w-xl mx-auto mb-10 reveal-up"
            style={{ transitionDelay: "100ms" }}
          >
            Join the beta and reclaim your intentionality. Chronicle is currently
            available for early access.
          </p>
          <div className="flex justify-center gap-4 reveal-up" style={{ transitionDelay: "200ms" }}>
            <Link
              href="/"
              className="bg-paper-50 text-primary font-mono-label text-label-mono px-8 py-4 rounded-lg hover:bg-paper-200 transition-colors shadow-lg"
            >
              Open Chronicle
            </Link>
            <Link
              href="/journal"
              className="border border-paper-50 text-paper-50 font-mono-label text-label-mono px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
            >
              Read Manifesto
            </Link>
          </div>
        </div>
        <div className="max-w-[1180px] mx-auto px-8 md:px-16 mt-24 pt-8 border-t border-surface-dim/20 flex flex-col md:flex-row justify-between items-center text-sm font-mono-label text-surface-dim/60">
          <p>© 2024 Chronicle. Crafted with intent.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-paper-50 transition-colors cursor-pointer">Twitter</span>
            <span className="hover:text-paper-50 transition-colors cursor-pointer">Instagram</span>
            <span className="hover:text-paper-50 transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

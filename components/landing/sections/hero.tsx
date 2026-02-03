"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-28 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-green-50/40 via-white to-white" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Eyebrow */}
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-green-700">
          Smart Agriculture Platform
        </p>

        {/* Headline */}
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Make better farming decisions
          <span className="block text-green-700">
            with real-time insights
          </span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          FARMIT helps farmers and agribusinesses monitor crops, diagnose issues,
          track farm activity, and improve productivity — all from one simple,
          intelligent dashboard.
        </p>

        {/* Actions */}
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/login">
            <Button
              size="lg"
              className="h-12 px-8 bg-green-600 hover:bg-green-700 text-sm font-medium"
            >
              Access Dashboard
            </Button>
          </Link>

          <Link href="#how-it-works">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-sm font-medium"
            >
              Learn more
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

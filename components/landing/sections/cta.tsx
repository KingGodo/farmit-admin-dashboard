"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-green-100/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {/* Eyebrow */}
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-green-700">
          Get started
        </p>

        {/* Headline */}
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Smarter farming starts today
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Join farmers and agribusinesses using FARMIT to detect crop problems
          early, improve yields, and make better decisions with confidence.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/login">
            <Button
              size="lg"
              className="h-12 rounded-lg bg-green-600 px-8 text-sm font-medium text-white hover:bg-green-700"
            >
              Go to Dashboard
            </Button>
          </Link>

          <Link href="#features">
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-lg px-8 text-sm font-medium"
            >
              Learn more
            </Button>
          </Link>
        </div>

        {/* Trust note */}
        <p className="mt-6 text-xs text-slate-400">
          No credit card required • Built for African farmers
        </p>
      </div>
    </section>
  );
}

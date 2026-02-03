"use client";

import {
  Leaf,
  Image,
  BarChart3,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Leaf,
      title: "Built for small-scale farmers",
      description:
        "Designed specifically for farmers in Southern Africa, with simple workflows and affordable access.",
    },
    {
      icon: Image,
      title: "Crop diagnosis via WhatsApp",
      description:
        "Farmers send crop images and messages using WhatsApp. FARMIT analyzes issues and provides guidance.",
    },
    {
      icon: BarChart3,
      title: "Actionable farm insights",
      description:
        "Track farm activity, crop health trends, and performance data to support better decisions.",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-28 bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-green-700">
            Features
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to manage farms intelligently
          </h2>
          <p className="mt-4 text-base text-slate-600">
            FARMIT combines AI, simple communication tools, and farm data into
            one practical platform.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-sm"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
                <Icon className="h-5 w-5 text-green-700" />
              </div>

              <h3 className="mb-2 text-lg font-medium tracking-tight text-slate-900">
                {title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

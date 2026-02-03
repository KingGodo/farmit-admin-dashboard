"use client";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Register farmers & farms",
      description:
        "Capture essential farm details including location, size, and crops through a simple onboarding process.",
    },
    {
      step: "02",
      title: "Monitor & diagnose crops",
      description:
        "Farmers send crop images and messages via WhatsApp. FARMIT analyzes issues and stores diagnostics.",
    },
    {
      step: "03",
      title: "Gain insights & improve yields",
      description:
        "Track farm activity, view analytics, and make data-driven decisions to improve productivity.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-28 bg-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-green-700">
            How it works
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Simple, practical, and built for real farmers
          </h2>
          <p className="mt-4 text-base text-slate-600">
            FARMIT is designed to fit naturally into how farmers already work —
            no complex tools, no steep learning curve.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-4"
            >
              {/* Step number */}
              <span className="text-sm font-medium text-green-700">
                {item.step}
              </span>

              {/* Title */}
              <h3 className="text-xl font-medium tracking-tight text-slate-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

export default function Stats() {
  const stats = [
    {
      value: "5,000+",
      label: "Farmers supported",
    },
    {
      value: "20,000+",
      label: "Crop images analyzed",
    },
    {
      value: "30%",
      label: "Average yield improvement",
    },
    {
      value: "24/7",
      label: "AI crop assistance",
    },
  ];

  return (
    <section
      id="stats"
      className="relative py-24 bg-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-green-700">
            Impact
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Measurable results on the ground
          </h2>
          <p className="mt-4 text-base text-slate-600">
            FARMIT is already helping farmers make better decisions and improve
            productivity across communities.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid gap-y-12 gap-x-10 sm:grid-cols-2 md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-4xl font-semibold tracking-tight text-slate-900">
                {value}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

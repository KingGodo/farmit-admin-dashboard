"use client";

const testimonials = [
  {
    name: "Tendai M.",
    role: "Maize Farmer, Gweru",
    quote:
      "FARMIT helped me identify nutrient deficiency early. My yields improved noticeably last season.",
  },
  {
    name: "Sarah N.",
    role: "Horticulture Farmer, Mutare",
    quote:
      "I just take a photo and get advice. It feels like having an agronomist in my pocket.",
  },
  {
    name: "John K.",
    role: "Small-scale Farmer, Masvingo",
    quote:
      "The recommendations are practical and affordable. No complicated jargon.",
  },
  {
    name: "Agnes R.",
    role: "Farmer, Kadoma",
    quote:
      "I reduced crop losses after using FARMIT for disease detection.",
  },
  {
    name: "Patrick D.",
    role: "Farmer, Midlands",
    quote:
      "This is the first farming app that actually understands our local challenges.",
  },
  {
    name: "Linda S.",
    role: "Extension Officer",
    quote:
      "FARMIT makes it easier to support more farmers efficiently.",
  },
];

function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="min-w-[320px] max-w-sm rounded-xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
      <p className="text-sm leading-relaxed text-slate-700">
        “{quote}”
      </p>
      <div className="mt-4">
        <p className="text-sm font-medium text-slate-900">{name}</p>
        <p className="text-xs text-slate-500">{role}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-green-700">
            Testimonials
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by farmers on the ground
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Real experiences from farmers and agricultural professionals using
            FARMIT every day.
          </p>
        </div>
      </div>

      {/* Row 1 – left to right */}
      <div className="relative mb-8 overflow-hidden">
        <div className="flex w-max gap-6 marquee">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={`row1-${i}`} {...t} />
          ))}
        </div>
      </div>

      {/* Row 2 – right to left */}
      <div className="relative overflow-hidden">
        <div className="flex w-max gap-6 marquee-reverse">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={`row2-${i}`} {...t} />
          ))}
        </div>
      </div>

      {/* Embedded animation styles */}
      <style jsx>{`
        .marquee {
          animation: marquee 40s linear infinite;
        }

        .marquee-reverse {
          animation: marquee-reverse 40s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  );
}

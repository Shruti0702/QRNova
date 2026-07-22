import {
  Download,
  ShieldCheck,
  Zap,
  Palette,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Generation",
    description:
      "Generate QR Codes in less than a second.",
  },
  {
    icon: Download,
    title: "Multiple Downloads",
    description:
      "Download PNG, SVG and PDF formats.",
  },
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Customize colors and styles easily.",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    description:
      "Your links never leave your browser.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <h2 className="text-4xl font-bold">
          Why Choose QRNova?
        </h2>

        <p className="mt-4 text-gray-500">
          Everything you need to generate modern QR Codes.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border p-8 transition hover:shadow-lg"
          >
            <feature.icon className="mb-5 h-10 w-10" />

            <h3 className="font-semibold text-xl">
              {feature.title}
            </h3>

            <p className="mt-3 text-gray-500">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
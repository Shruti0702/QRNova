import QRGenerator from "@/components/qr/QRGenerator";

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 text-center">
      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
        Free • Fast • Secure
      </span>

      <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
        Generate Beautiful QR Codes Instantly
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
        Create beautiful QR codes for any website in seconds.
        Download them in PNG, SVG and PDF formats — completely free.
      </p>

      <div className="mt-14">
        <QRGenerator />
      </div>
    </section>
  );
}
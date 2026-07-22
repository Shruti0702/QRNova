import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | QRNova",
  description:
    "Read the QRNova Disclaimer regarding QR code generation, uploaded content, external links, service availability, and user responsibilities.",
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold">Disclaimer</h1>

      <p className="mt-4 text-gray-600">
        Last Updated: July 22, 2026
      </p>

      <p className="mt-8 leading-8 text-gray-700">
        The information and services provided on QRNova are offered in good
        faith for general informational and QR code generation purposes. While
        we strive to provide a secure and reliable platform, we make no
        guarantees regarding the completeness, accuracy, reliability, or
        availability of the information or services provided.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          QR Code Content
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova generates QR codes based entirely on the content provided by
          users. We do not create, edit, review, or endorse the websites,
          documents, text, or other information encoded within a QR code.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          Users are solely responsible for the content they generate and share
          through QRNova.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Uploaded PDF Files
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova allows users to upload PDF files for QR code generation.
          Uploaded files are stored temporarily and are intended only to support
          QR code functionality. Files are generally removed automatically after
          approximately seven days.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          We do not verify, review, or monitor the contents of uploaded files.
          Users are responsible for ensuring they have the legal right to upload
          and distribute any document.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          External Websites
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QR codes generated through QRNova may point to third-party websites or
          services. We have no control over the content, privacy practices,
          availability, or security of those external websites.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          Visiting any third-party website is entirely at your own discretion
          and risk.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          No Professional Advice
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          The information available on QRNova should not be considered legal,
          financial, business, cybersecurity, or professional advice. Users
          should seek appropriate professional guidance whenever necessary.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Service Availability
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Although we aim to provide uninterrupted access to QRNova, we cannot
          guarantee continuous availability. Maintenance, software updates,
          network issues, or circumstances beyond our control may temporarily
          affect the service.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Limitation of Liability
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova and its owners shall not be liable for any direct, indirect,
          incidental, consequential, or special damages resulting from the use
          of the website, generated QR codes, uploaded files, or any third-party
          content accessed through QR codes.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Google AdSense & Third-Party Advertising
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova may display advertisements provided by third-party advertising
          partners, including Google AdSense. These advertisements are
          automatically served based on user preferences and other factors. We
          do not personally endorse or guarantee the products or services shown
          in advertisements.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Changes to This Disclaimer
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We reserve the right to modify this Disclaimer at any time. Updated
          versions will be published on this page with the revised date.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Contact Us
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          If you have any questions regarding this Disclaimer, please contact us
          through the Contact page available on QRNova.
        </p>
      </section>
    </main>
  );
}
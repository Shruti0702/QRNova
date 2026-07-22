import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | QRNova",
  description:
    "Read the Terms & Conditions for using QRNova's free QR Code Generator, including account rules, acceptable use, PDF uploads, and service limitations.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold">Terms & Conditions</h1>

      <p className="mt-4 text-gray-600">
        Last Updated: July 22, 2026
      </p>

      <p className="mt-8 leading-8 text-gray-700">
        Welcome to QRNova. By accessing or using our website, you agree to
        comply with these Terms & Conditions. If you do not agree with any part
        of these terms, please discontinue using our services.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Acceptance of Terms
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Your use of QRNova indicates that you accept these Terms &
          Conditions and agree to follow all applicable laws and regulations.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          User Accounts
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          You are responsible for maintaining the confidentiality of your
          account credentials and for all activities performed under your
          account.
        </p>

        <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-700">
          <li>Provide accurate registration information.</li>
          <li>Keep your password secure.</li>
          <li>Notify us immediately if your account is compromised.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Acceptable Use
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova is intended for lawful and responsible use only.
        </p>

        <p className="mt-4 font-medium">
          You must NOT use QRNova to generate QR codes that:
        </p>

        <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-700">
          <li>Contain phishing or fraudulent links.</li>
          <li>Spread malware or harmful software.</li>
          <li>Promote illegal goods or services.</li>
          <li>Violate intellectual property rights.</li>
          <li>Contain hateful, abusive, or illegal content.</li>
          <li>Attempt to deceive or impersonate individuals or organizations.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          PDF Upload Policy
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          Users may upload PDF files for QR code generation. Uploaded PDFs are
          stored temporarily and are generally available for approximately
          seven days before being removed automatically.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          You must only upload files that you own or have permission to
          distribute.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          QR History
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova stores your generated QR history within your account so that
          you can view and manage previously generated QR codes.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Intellectual Property
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          The QRNova website, branding, logos, design, and original content are
          protected by applicable intellectual property laws. You may not copy,
          redistribute, or reproduce any part of the website without prior
          permission.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Service Availability
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          While we strive to keep QRNova available at all times, we do not
          guarantee uninterrupted service. Maintenance, technical issues, or
          unforeseen events may temporarily affect availability.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Account Suspension
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We reserve the right to suspend or permanently terminate accounts
          involved in abusive, fraudulent, illegal, or harmful activities
          without prior notice.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Limitation of Liability
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova provides its services on an "as is" and "as available" basis.
          We are not liable for any direct, indirect, incidental, or
          consequential damages arising from the use or inability to use our
          services.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Changes to These Terms
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We may update these Terms & Conditions from time to time. Continued
          use of QRNova after any updates constitutes acceptance of the revised
          terms.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Contact
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          If you have any questions regarding these Terms & Conditions, please
          visit the Contact page available on QRNova.
        </p>
      </section>
    </main>
  );
}
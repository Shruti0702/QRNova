import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | QRNova",
  description:
    "Read QRNova's Privacy Policy to understand how we collect, use, protect, and store your information while using our free QR Code Generator.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold">Privacy Policy</h1>

      <p className="mt-4 text-gray-600">
        Last Updated: July 22, 2026
      </p>

      <p className="mt-8 leading-8 text-gray-700">
        Welcome to QRNova. Your privacy is important to us. This Privacy
        Policy explains what information we collect, how we use it, how we
        protect it, and your rights while using our services.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Information We Collect
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          When you create an account on QRNova, we collect your name and email
          address to provide authentication, maintain your account, and display
          your QR history.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          We also store the QR codes you generate so that you can access your
          generation history from your dashboard.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          PDF Uploads
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova allows users to upload PDF files for QR code generation.
          Uploaded PDFs are stored temporarily and are automatically removed
          after approximately seven days. We do not permanently retain uploaded
          PDF files.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          How We Use Your Information
        </h2>

        <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-700">
          <li>Provide QR code generation services.</li>
          <li>Maintain your QR history.</li>
          <li>Improve website performance and security.</li>
          <li>Prevent abuse, spam, and malicious activity.</li>
          <li>Respond to support requests.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Cookies
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova may use cookies and similar technologies to improve user
          experience, remember login sessions, and analyze website traffic.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Google AdSense
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova may display advertisements provided by Google AdSense. Google
          and its partners may use cookies to serve personalized or
          non-personalized advertisements based on your browsing activity.
        </p>

        <p className="mt-4 leading-8 text-gray-700">
          You can learn more about Google's advertising policies by visiting
          Google's Privacy & Terms pages.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Data Security
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We implement reasonable security measures to protect your personal
          information. However, no internet transmission or electronic storage
          method can be guaranteed to be completely secure.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Third-Party Services
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          QRNova may use trusted third-party services for authentication,
          temporary file storage, analytics, hosting, and advertising. These
          services have their own privacy policies and security practices.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Your Rights
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          You may request deletion of your account and associated information by
          contacting us. Temporary uploaded files are automatically deleted
          according to our retention policy.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Changes to This Policy
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          We may update this Privacy Policy periodically to reflect changes in
          our services, legal requirements, or security practices. Updated
          versions will always be published on this page.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">
          Contact Us
        </h2>

        <p className="mt-4 leading-8 text-gray-700">
          If you have any questions regarding this Privacy Policy, please visit
          the Contact page available on QRNova.
        </p>
      </section>
    </main>
  );
}
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">

      <h1 className="text-4xl font-bold">
        About QRNova
      </h1>

      <p className="mt-6 text-lg text-gray-600">
        QRNova is a simple and powerful QR code generator
        designed to create customized QR codes instantly.
      </p>


      <div className="mt-10 space-y-6">

        <section>
          <h2 className="text-2xl font-semibold">
            What is QRNova?
          </h2>

          <p className="mt-2 text-gray-600">
            QRNova allows users to generate QR codes for
            websites, text messages, and PDF documents.
            Users can customize QR colors, size and add
            center icons to create unique QR designs.
          </p>
        </section>


        <section>
          <h2 className="text-2xl font-semibold">
            Why use QRNova?
          </h2>

          <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-600">

            <li>
              Generate QR codes instantly
            </li>

            <li>
              Customize colors and appearance
            </li>

            <li>
              Create QR codes for documents and links
            </li>

            <li>
              Secure URL checking
            </li>

            <li>
              Simple and user friendly experience
            </li>

          </ul>
        </section>


        <section>

          <h2 className="text-2xl font-semibold">
            PDF QR Codes
          </h2>

          <p className="mt-2 text-gray-600">
            When you upload a PDF file, QRNova creates
            a temporary accessible link for your document.
            The uploaded PDF link remains active for
            7 days, after which it is automatically removed.
          </p>

        </section>


      </div>


    </main>
  );
}
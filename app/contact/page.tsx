export default function ContactPage() {
  return (
    <main className="mx-auto mt-12 max-w-5xl px-6">

      <section className="rounded-2xl border bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-bold">
          Contact QRNova
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Have questions, suggestions, or feedback?
          We would love to hear from you.
        </p>


        <div className="mt-8 grid gap-6 md:grid-cols-2">


          {/* About */}
          <div className="rounded-xl border p-6">

            <h2 className="text-xl font-semibold">
              About QRNova
            </h2>

            <p className="mt-3 text-gray-600 leading-relaxed">

              QRNova is a simple and powerful QR code
              generator that allows users to create
              customized QR codes for websites, text,
              and PDF files.

              <br />
              <br />

              Users can customize QR colors, size,
              and add a center icon to make their QR
              codes more personalized.

            </p>

          </div>



          {/* PDF Info */}
          <div className="rounded-xl border p-6">

            <h2 className="text-xl font-semibold">
              PDF Upload Information
            </h2>

            <p className="mt-3 text-gray-600 leading-relaxed">

              When you upload a PDF file, QRNova creates
              a temporary link for your file.

              <br />
              <br />

              The PDF link remains active for
              <b> 7 days </b>
              and automatically expires after that period.

              <br />
              <br />

              Files are not stored permanently and are
              removed after expiry.

            </p>

          </div>



        </div>



        {/* Contact */}
        <div className="mt-8 rounded-xl bg-gray-50 p-6">

          <h2 className="text-xl font-semibold">
            Get In Touch
          </h2>


          <p className="mt-3 text-gray-600">
            For feedback, bug reports, or feature
            requests, contact us at:
          </p>


          <a
            href="mailto:support@qrnova.com"
            className="mt-3 inline-block text-blue-600 hover:underline"
          >
            support@qrnova.com
          </a>


        </div>


      </section>


    </main>
  );
}
import Link from "next/link";
import {
  QrCode,
  Palette,
  FileText,
  ShieldCheck,
  Download,
  MapPin,
  Zap
} from "lucide-react";


export default function Home() {
  return (
    <main>

      {/* Hero Section */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">


          <div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Create Customized QR Codes
              <span className="text-blue-600">
                {" "}Instantly
              </span>
            </h1>

            <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
              QRNova helps you generate beautiful and
              customizable QR codes for websites, text,
              and PDF files. Change colors, size, and add
              icons to create unique QR codes easily.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
  href="/signup"
  className="w-full rounded-lg bg-black px-6 py-3 text-center text-white transition hover:opacity-90 sm:w-auto"
>
  Create QR
</Link>


              <Link
                href="/contact"
                className="w-full rounded-lg border px-8 py-3 text-center transition hover:bg-gray-100 sm:w-auto"
              >
                Contact
              </Link>


            </div>


          </div>




          <div className="flex justify-center">

            <div className="rounded-3xl border bg-white p-6 shadow-lg sm:p-8 lg:p-10">

              <QrCode
                size={180}
                strokeWidth={1.5}
                className="sm:h-[220px] sm:w-[220px]"
              />

            </div>

          </div>


        </div>

      </section>





      {/* Features */}

      <section className="bg-gray-50 py-16">

        <div className="mx-auto max-w-7xl px-6">


          <h2 className="text-center text-2xl font-bold sm:text-3xl">
            Everything You Need To Create QR Codes
          </h2>


          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            Create professional QR codes with powerful
            customization options.
          </p>



          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-4 rounded-xl p-2">
  <Palette className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      Custom Design
    </h3>

    <p className="mt-2 text-gray-600">
      Customize QR colors, background, size, and add a center logo.
    </p>
  </div>
</div>

<div className="flex items-start gap-4">
  <FileText className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      PDF QR Codes
    </h3>

    <p className="mt-2 text-gray-600">
      Upload PDF files and generate temporary QR links.
    </p>
  </div>
</div>

<div className="flex items-start gap-4">
  <ShieldCheck className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      Secure Validation
    </h3>

    <p className="mt-2 text-gray-600">
      URLs are checked before downloadable QR codes are created.
    </p>
  </div>
</div>

<div className="flex items-start gap-4">
  <MapPin className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      Icon & Logo Support
    </h3>

    <p className="mt-2 text-gray-600">
      Add icons or upload your own logo in the center of your QR code.
    </p>
  </div>
</div>

<div className="flex items-start gap-4">
  <Download className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      High Quality Download
    </h3>

    <p className="mt-2 text-gray-600">
      Download your QR code instantly as a high-quality PNG image.
    </p>
  </div>
</div>

<div className="flex items-start gap-4">
  <Zap className="mt-1 h-7 w-7 text-blue-600" />

  <div>
    <h3 className="text-xl font-semibold">
      Instant Generation
    </h3>

    <p className="mt-2 text-gray-600">
      Create your QR code within seconds with a simple workflow.
    </p>
  </div>
</div>
          </div>


        </div>

      </section>






      {/* How it works */}

      <section className="mx-auto max-w-5xl px-6 py-16">


        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          How QRNova Works
        </h2>


        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">


          <Step
            number="1"
            text="Enter your website, text, or upload a PDF."
          />


          <Step
            number="2"
            text="Customize colors, size, and center icon."
          />


          <Step
            number="3"
            text="Download your QR code instantly."
          />


        </div>


      </section>




    </main>
  );
}








function Step({
  number,
  text,
}:{
  number:string;
  text:string;
}){

  return (

    <div className="rounded-xl border p-6 text-center">

      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
        {number}
      </div>


      <p className="mt-4 text-gray-600">
        {text}
      </p>


    </div>

  );

}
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

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">


          <div>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Create Customized QR Codes
              <span className="text-blue-600">
                {" "}Instantly
              </span>
            </h1>


            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              QRNova helps you generate beautiful and
              customizable QR codes for websites, text,
              and PDF files. Change colors, size, and add
              icons to create unique QR codes easily.
            </p>



            <div className="mt-8 flex gap-4">

              <Link
  href="/signup"
  className="rounded-lg bg-black px-6 py-3 text-white transition hover:opacity-90"
>
  Create QR
</Link>


              <Link
                href="/contact"
                className="rounded-lg border px-8 py-3 transition hover:bg-gray-100"
              >
                Contact
              </Link>


            </div>


          </div>




          <div className="flex justify-center">

            <div className="rounded-3xl border bg-white p-10 shadow-lg">

              <QrCode
                size={220}
                strokeWidth={1.5}
              />

            </div>

          </div>


        </div>

      </section>





      {/* Features */}

      <section className="bg-gray-50 py-16">

        <div className="mx-auto max-w-7xl px-6">


          <h2 className="text-center text-3xl font-bold">
            Everything You Need To Create QR Codes
          </h2>


          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
            Create professional QR codes with powerful
            customization options.
          </p>



          <div className="mt-12 grid gap-6 md:grid-cols-3">



            <FeatureCard
              icon={<Palette />}
              title="Custom Design"
              description="Customize QR colors, background, size, and add a center icon."
            />


            <FeatureCard
              icon={<FileText />}
              title="PDF QR Codes"
              description="Upload PDF files and generate temporary QR links."
            />


            <FeatureCard
              icon={<ShieldCheck />}
              title="Secure Validation"
              description="URLs are checked before generating downloadable QR codes."
            />



            <FeatureCard
              icon={<MapPin />}
              title="Icon Support"
              description="Add meaningful center icons like location, text, and file symbols."
            />


            <FeatureCard
              icon={<Download />}
              title="Download Easily"
              description="Export your customized QR code as a high quality PNG image."
            />


            <FeatureCard
              icon={<Zap />}
              title="Fast Generation"
              description="Generate QR codes instantly without unnecessary steps."
            />


          </div>


        </div>

      </section>






      {/* How it works */}

      <section className="mx-auto max-w-5xl px-6 py-16">


        <h2 className="text-center text-3xl font-bold">
          How QRNova Works
        </h2>


        <div className="mt-10 grid gap-6 md:grid-cols-3">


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




function FeatureCard({
  icon,
  title,
  description,
}:{
  icon:React.ReactNode;
  title:string;
  description:string;
}){

  return (

    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <div className="mb-4">
        {icon}
      </div>


      <h3 className="text-xl font-semibold">
        {title}
      </h3>


      <p className="mt-3 text-gray-600">
        {description}
      </p>


    </div>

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
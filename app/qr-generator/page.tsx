"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import QRCode from "react-qr-code";
import { supabase } from "@/lib/supbase";

import {
  Link,
  FileText,
  MapPin,
  Type
} from "lucide-react";
export default function QRGenerator() {
const [logoType, setLogoType] = useState<
"none" | "url" | "pdf" | "text" | "location"
>("none");

const [customLogo, setCustomLogo] = useState<string>("");
  const qrRef = useRef<HTMLDivElement>(null);

  const [url, setUrl] = useState("");

  const [qrType, setQrType] = useState<
    "website" | "text" | "pdf"
  >("website");


  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [qrSize, setQrSize] = useState(220);

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");



  const qrValue = url.trim();

async function saveQRHistory() {

  const {
    data:{
      user
    }
  } = await supabase.auth.getUser();


  if(!user){

    alert("Please login to generate QR");

    return false;

  }


  const {error} = await supabase
  .from("qr_codes")
  .insert({

    user_id:user.id,

    type:qrType,

    content:qrValue

  });


  if(error){

    console.error(error);

    alert(
      "Unable to save QR history"
    );

    return false;

  }


  return true;

}

  function clearAll() {

    setUrl("");
    setError("");
    setQrType("website");
    setFgColor("#000000");
    setBgColor("#ffffff");
    setQrSize(220);

  }




  async function uploadPDF(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file = e.target.files?.[0];

    if (!file) return;


    if (file.type !== "application/pdf") {

      setError("Only PDF files are allowed");
      return;

    }


    setUploading(true);
    setError("");



    try {


      const formData = new FormData();

      formData.append(
        "file",
        file
      );



      const response = await fetch(
        "/api/upload-pdf",
        {
          method:"POST",
          body:formData
        }
      );



      const result =
        await response.json();



      if(!response.ok){

        throw new Error(
          result.error ||
          "Upload failed"
        );

      }



      setUrl(result.url);



    }
    catch(err:any){

      setError(
        err.message
      );

    }
    finally{

      setUploading(false);

    }


  }





  async function downloadPNG(){

    if(
      !qrRef.current ||
      !qrValue
    ) return;


    const saved = await saveQRHistory();


    if(!saved){
      return;
    }


    try{


      // Security validation
      // only website/pdf

      if(
        qrType==="website" ||
        qrType==="pdf"
      ){


        const response =
          await fetch(
            "/api/validate-url",
            {

              method:"POST",

              headers:{
                "Content-Type":
                "application/json"
              },


              body:JSON.stringify({
                url:qrValue
              })

            }
          );



        const result =
          await response.json();



        if(!result.valid){

          alert(
            result.reason
          );

          return;

        }


      }





      const dataUrl =
        await toPng(
          qrRef.current,
          {
            cacheBust:true,
            pixelRatio:4
          }
        );



      const link =
        document.createElement(
          "a"
        );


      link.download =
        "qrnova.png";


      link.href =
        dataUrl;


      link.click();



    }
    catch(err){

      console.error(err);

      alert(
        "Download failed"
      );

    }

  }







return (

<section className="mx-auto mt-12 max-w-5xl px-6">


<div className="grid gap-8 lg:grid-cols-2">



{/* CONTROLS */}


<div className="rounded-2xl border bg-white p-6 shadow-sm">


<h2 className="text-2xl font-bold">
Generate QR Code
</h2>


<p className="mt-2 text-gray-500">
Create QR for URL, Text or PDF
</p>





<label className="mt-6 block text-sm font-medium">
QR Type
</label>


<select

value={qrType}

onChange={(e)=>
setQrType(
e.target.value as
"website" |
"text" |
"pdf"
)
}

className="mt-2 w-full rounded-lg border px-4 py-3"

>


<option value="website">
Website URL
</option>


<option value="text">
Text
</option>


<option value="pdf">
Upload PDF
</option>


</select>






{
qrType==="pdf" && (

<div className="mt-5">

<label className="block text-sm font-medium">
Upload PDF
</label>


<input

type="file"

accept="application/pdf"

onChange={uploadPDF}

className="mt-2 w-full"

/>


{
uploading &&
<p className="mt-2 text-sm text-blue-600">
Uploading PDF...
</p>
}


</div>

)

}






<input

type="text"

placeholder={
qrType==="text"
?
"Enter text"
:
qrType==="pdf"
?
"PDF link will appear here"
:
"https://example.com"
}


value={url}


onChange={(e)=>
setUrl(e.target.value)
}


className="mt-6 w-full rounded-lg border px-4 py-3"

/>





{
error &&

<p className="mt-2 text-sm text-red-600">
{error}
</p>

}







<div className="mt-6 grid grid-cols-2 gap-4">


<div>

<label className="text-sm font-medium">
QR Color
</label>


<input

type="color"

value={fgColor}

onChange={(e)=>
setFgColor(e.target.value)
}

className="mt-2 h-12 w-full"

/>

</div>




<div>

<label className="text-sm font-medium">
Background
</label>


<input

type="color"

value={bgColor}

onChange={(e)=>
setBgColor(e.target.value)
}

className="mt-2 h-12 w-full"

/>

</div>


</div>


{/* QR CENTER ICON */}

<div className="mt-6">

<label className="mb-2 block text-sm font-medium">
Center Icon
</label>


<div className="grid grid-cols-5 gap-3">


<button
onClick={()=>setLogoType("none")}
className="rounded-lg border p-3"
>
None
</button>


<button
onClick={()=>setLogoType("url")}
className="rounded-lg border p-3"
>
<Link size={22}/>
</button>


<button
onClick={()=>setLogoType("pdf")}
className="rounded-lg border p-3"
>
<FileText size={22}/>
</button>


<button
onClick={()=>setLogoType("text")}
className="rounded-lg border p-3"
>
<Type size={22}/>
</button>


<button
onClick={()=>setLogoType("location")}
className="rounded-lg border p-3"
>
<MapPin size={22}/>
</button>


</div>


<input
type="file"
accept="image/*"
className="mt-4"
onChange={(e)=>{

const file=e.target.files?.[0];

if(file){

const reader=new FileReader();

reader.onload=()=>{
setCustomLogo(
reader.result as string
);
};

reader.readAsDataURL(file);

}

}}
/>

</div>



<div className="mt-6">

<label className="text-sm font-medium">
QR Size ({qrSize}px)
</label>


<input

type="range"

min="220"

max="500"

step="10"

value={qrSize}

onChange={(e)=>
setQrSize(
Number(e.target.value)
)
}

className="w-full"

/>


</div>





<button

onClick={clearAll}

className="mt-8 w-full rounded-lg border py-3"

>

Clear

</button>



</div>








{/* PREVIEW */}



<div className="flex flex-col items-center justify-center rounded-2xl border bg-white p-6 shadow-sm">


{

qrValue ?

<>

<div
ref={qrRef}
className="relative rounded-xl bg-white p-4"
>

<QRCode
  value={qrValue}
  size={qrSize}
  bgColor={bgColor}
  fgColor={fgColor}
  level="H"
/>

{(customLogo || logoType!=="none") && (

<div
className="
absolute
left-1/2
top-1/2
-translate-x-1/2
-translate-y-1/2
flex
items-center
justify-center
rounded-lg
bg-white
p-2
"
>

{
customLogo ?
<img
src={customLogo}
className="h-8 w-8 object-contain"
/>
:

logoType==="location"?

<MapPin size={24}/>

:

logoType==="pdf"?

<FileText size={35}/>

:

logoType==="text"?

<Type size={35}/>

:

<Link size={35}/>

}


</div>

)}

</div>



<button

onClick={downloadPNG}

className="mt-6 rounded-lg bg-green-600 px-8 py-3 text-white"

>

Download PNG

</button>


</>


:

<p className="text-gray-500">
Your QR Code will appear here.
</p>


}



</div>



</div>


</section>

);


}
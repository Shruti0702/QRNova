import { NextResponse } from "next/server";
import { supabase } from "@/lib/supbase";


export async function POST(req: Request) {

  try {

    const formData = await req.formData();

    const file = formData.get("file") as File;


    if (!file) {
      return NextResponse.json(
        {
          error: "No file uploaded"
        },
        {
          status: 400
        }
      );
    }



    // Only PDF allowed

    if (file.type !== "application/pdf") {

      return NextResponse.json(
        {
          error: "Only PDF files are allowed"
        },
        {
          status: 400
        }
      );

    }



    // 5 MB limit

    if (file.size > 5 * 1024 * 1024) {

      return NextResponse.json(
        {
          error: "Maximum file size is 5MB"
        },
        {
          status: 400
        }
      );

    }



    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);



    const fileName =
      `${crypto.randomUUID()}.pdf`;



    const { error } =
      await supabase.storage
        .from("qr-files")
        .upload(
          fileName,
          buffer,
          {
            contentType:
              "application/pdf",
            upsert:false
          }
        );



    if (error) {

      return NextResponse.json(
        {
          error:error.message
        },
        {
          status:500
        }
      );

    }



    const {
      data
    } =
      supabase.storage
      .from("qr-files")
      .getPublicUrl(fileName);



    return NextResponse.json({

      url:data.publicUrl,

      expiresIn:"7 days"

    });



  } catch(error){

    return NextResponse.json(
      {
        error:"Upload failed"
      },
      {
        status:500
      }
    );

  }

}
import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns/promises";
import net from "node:net";
import { ratelimit } from "@/lib/ratelimit";

function isPrivateIPv4(ip: string) {
  const parts = ip.split(".").map(Number);

  if (parts.length !== 4) return false;

  // 0.0.0.0/8
  if (parts[0] === 0) return true;

  // 10.0.0.0/8
  if (parts[0] === 10) return true;

  // 127.0.0.0/8
  if (parts[0] === 127) return true;

  // 169.254.0.0/16
  if (
    parts[0] === 169 &&
    parts[1] === 254
  ) {
    return true;
  }

  // 192.168.0.0/16
  if (
    parts[0] === 192 &&
    parts[1] === 168
  ) {
    return true;
  }

  // 172.16.0.0 - 172.31.255.255
  if (
    parts[0] === 172 &&
    parts[1] >= 16 &&
    parts[1] <= 31
  ) {
    return true;
  }


  return false;
}


function isBlockedHostname(hostname:string){

  const host = hostname.toLowerCase();

  return (
    host === "localhost" ||
    host === "::1"
  );

}



export async function POST(
  req: NextRequest
){

  try {
    const ip =
  req.headers.get("x-forwarded-for")?.split(",")[0] ??
  "anonymous";

const { success } = await ratelimit.limit(ip);

if (!success) {
  return NextResponse.json(
    {
      valid: false,
      reason: "Too many requests. Please try again later.",
    },
    {
      status: 429,
    }
  );
}
    const {url} = await req.json();


    if(!url){

      return NextResponse.json({
        valid:false,
        reason:"URL required"
      });

    }



    let parsed:URL;


    try{

      parsed = new URL(url);

    }
    catch{

      return NextResponse.json({
        valid:false,
        reason:"Invalid URL"
      });

    }



    if(
      parsed.protocol !== "http:" &&
      parsed.protocol !== "https:"
    ){

      return NextResponse.json({
        valid:false,
        reason:"Only HTTP/HTTPS allowed"
      });

    }



    // Block localhost names

    if(isBlockedHostname(parsed.hostname)){

      return NextResponse.json({
        valid:false,
        reason:"Blocked hostname"
      });

    }



    // DNS lookup

    let lookup;


    try{

      lookup = await dns.lookup(
        parsed.hostname
      );

    }
    catch{

      return NextResponse.json({
        valid:false,
        reason:"Domain not found"
      });

    }



    // Check resolved IP

    if(
      net.isIP(lookup.address) &&
      isPrivateIPv4(lookup.address)
    ){

      return NextResponse.json({
        valid:false,
        reason:"Private IP blocked"
      });

    }



    return NextResponse.json({

      valid:true,
      domain:parsed.hostname,
      ip:lookup.address

    });



  }
  catch{

    return NextResponse.json(
      {
        valid:false,
        reason:"Server error"
      },
      {
        status:500
      }
    );

  }

}
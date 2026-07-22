"use client";

import { useState } from "react";
import { supabase } from "@/lib/supbase";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [error,setError] = useState("");
  const [message,setMessage] = useState("");

  const [loading,setLoading] = useState(false);



  async function handleLogin(){

    setError("");
    setMessage("");


    if(!email || !password){

      setError("Please enter email and password");
      return;

    }


    setLoading(true);



    const { data, error } =
      await supabase.auth.signInWithPassword({

        email,

        password

      });



    if(error){

      if(
        error.message.includes(
          "Email not confirmed"
        )
      ){

        setError(
          "Please confirm your email before logging in."
        );

      }
      else{

        setError(
          error.message
        );

      }


      setLoading(false);
      return;

    }



    if(data.user){


      // Create profile after first successful login

      const { data:profile } =
      await supabase
      .from("profiles")
      .select("*")
      .eq(
        "id",
        data.user.id
      )
      .single();



      if(!profile){

        await supabase
        .from("profiles")
        .insert({

          id:data.user.id,

          email:data.user.email,

          name:
          data.user.user_metadata?.name || "User"

        });

      }


    }



    setMessage(
      "Login successful! Redirecting..."
    );


    setTimeout(()=>{

      router.replace("/dashboard");

    },1000);



    setLoading(false);

  }





  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">


      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">


        <h1 className="text-3xl font-bold">
          Welcome Back
        </h1>


        <p className="mt-2 text-gray-500">
          Login to create and manage your QR codes.
        </p>




        <input

          type="email"

          placeholder="Email Address"

          value={email}

          onChange={(e)=>
            setEmail(e.target.value)
          }

          className="mt-6 w-full rounded-lg border px-4 py-3"

        />



        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e)=>
            setPassword(e.target.value)
          }

          className="mt-4 w-full rounded-lg border px-4 py-3"

        />





        {
          error &&

          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">

            {error}

          </p>

        }



        {
          message &&

          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">

            {message}

          </p>

        }





        <button

          onClick={handleLogin}

          disabled={loading}

          className="mt-6 w-full rounded-lg bg-black py-3 text-white disabled:opacity-50"

        >

          {
            loading
            ?
            "Logging in..."
            :
            "Login"
          }


        </button>





        <button

          onClick={()=>router.push("/signup")}

          className="mt-4 w-full text-sm text-blue-600"

        >

          Don't have an account? Sign Up

        </button>



      </div>


    </div>

  );

}
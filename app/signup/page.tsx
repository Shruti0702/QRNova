"use client";

import { useState } from "react";
import { supabase } from "@/lib/supbase";
import { useRouter } from "next/navigation";

export default function SignupPage() {

  const router = useRouter();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");

  const [error,setError] = useState("");
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);



  async function handleSignup(){

    setError("");
    setMessage("");


    if(!name || !email || !password || !confirmPassword){
      setError("Please fill all fields");
      return;
    }


    if(password !== confirmPassword){
      setError("Passwords do not match");
      return;
    }


    if(password.length < 6){
      setError("Password must be at least 6 characters");
      return;
    }


    setLoading(true);



    const { error } = await supabase.auth.signUp({

      email,

      password,

      options:{
        data:{
          name:name
        }
      }

    });



    if(error){

      setError(error.message);
      setLoading(false);
      return;

    }



    setMessage(
  "Account created successfully! We've sent a verification email. Please verify your email, then you'll be redirected to the login page."
);

setTimeout(() => {
  router.replace("/login");
}, 3000);


    setLoading(false);

  }



  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">


      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">


        <h1 className="text-3xl font-bold">
          Create Account
        </h1>


        <p className="mt-2 text-gray-500">
          Join QRNova and manage your QR codes.
        </p>



        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className="mt-6 w-full rounded-lg border px-4 py-3"
        />



        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="mt-4 w-full rounded-lg border px-4 py-3"
        />



        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="mt-4 w-full rounded-lg border px-4 py-3"
        />



        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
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

          onClick={handleSignup}

          disabled={loading}

          className="mt-6 w-full rounded-lg bg-black py-3 text-white disabled:opacity-50"

        >

          {
            loading
            ?
            "Creating Account..."
            :
            "Sign Up"
          }


        </button>



        <button

          onClick={()=>router.push("/login")}

          className="mt-4 w-full text-sm text-blue-600"

        >

          Already have an account? Login

        </button>



      </div>


    </div>

  );

}
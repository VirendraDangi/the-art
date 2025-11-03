import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

type FormData = {
  email: string;
  password: string;
  remember: boolean;
};

const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate()

  
   const mutation = useMutation({

     mutationFn:async(oldUser:FormData)=>{
        const res = await axios.post("http://localhost:3000/api/auth/login",oldUser,{
          withCredentials:true
        })
         return res.data
        
     } ,
     onSuccess: (data) => {
      console.log("login success:", data);
      alert("Account login successfully!");
        navigate("/")
    },
    onError: (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error("login error:", error.response?.data);

    const data = error.response?.data;

    // Try to extract useful messages
    const fieldError =
      data?.errors?.fieldErrors?.password?.[0] ||
      data?.errors?.fieldErrors?.email?.[0] ||
      data?.errors?.formErrors?.[0] ||
      "Login failed. Please check your input.";

    alert(fieldError);
  } else {
    console.error("Unexpected error:", error);
    alert("An unexpected error occurred");
  }
},

   })


  const onSubmit = (data: FormData) => {
     mutation.mutate(data)
  };

  return (
    <div className="flex min-h-screen bg-[#111826] text-white">

      {/* left Section (Login Form) */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-10">
        <div className="bg-[#1f2a38]/70 backdrop-blur-lg p-10 rounded-2xl shadow-2xl  w-full max-w-[500px]">
          <h2 className="text-3xl text-center mb-2">Welcome Back</h2>
          <p className="text-sm text-center mb-8 text-gray-400">
            Hey, enter your details to log in to your account
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Input */}
            <div>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                className="w-full p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="text-center text-sm text-gray-400 mt-4">
              Don’t have an account?{" "}
              <Link
                 to={"/signup"}

                className="text-red-400 font-medium hover:text-red-300 transition"
              >
                Sign Up
              </Link>
            </div>

            {/* Submit Button */}
           
            <button
  type="submit"
  disabled={mutation.isPending}
  className={`w-full cursor-pointer bg-white text-black font-semibold rounded-full py-3 mt-4 transition-transform duration-200 
    ${mutation.isPending 
      ? "opacity-60 cursor-not-allowed" 
      : "hover:bg-gray-200 hover:scale-[1.02]"
    }`}
>
  Sign In
</button>
          </form>

        
        </div>
      </div>

      {/* right Section (Image + Branding) */}
      <div className="hidden md:flex w-2/3 items-center justify-center relative overflow-hidden">
        <img
          src="/signup.png"
          alt="Login Illustration"
          className="w-[80%] max-w-[600px] object-contain rounded-3xl transition-transform duration-300 hover:scale-105"
        />

        {/* Optional overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent"></div>

        {/* Text overlay */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
          <h2 className="text-2xl font-bold tracking-wide">
            Create. Inspire. Earn.
          </h2>
          <p className="text-gray-400 text-sm mt-2">Join the FrAC community today</p>
        </div>
      </div>


    </div>
  );
};

export default Login;






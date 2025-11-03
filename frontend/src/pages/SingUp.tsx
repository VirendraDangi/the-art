import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

// import { useAppDispatch } from "../hook/hook";


type FormData = {
  username: string;
  email: string;
  password: string;
  fullname: {
    firstname: string;
    lastname: string;
  };
  role: "user" | "seller";
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
};


const SignUp: React.FC = () => {
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<FormData>();


  const [showPassword, setShowPassword] = useState(false);



 const mutation = useMutation({
   mutationFn: async(newUser:FormData)=>{
      const res = await axios.post("http://localhost:3000/api/auth/register",newUser,{
        withCredentials:true
      });
       return res.data
   } ,
    onSuccess: (data) => {
      console.log("Signup success:", data);
       console.log(data);
       
        
      alert("Account created successfully!");
        // navigate("/")
    },
    onError: (error: unknown) => {
  if (axios.isAxiosError(error)) {
    // Axios error type-safe access
    console.error("Signup error:", error.response?.data);
    alert(error.response?.data?.message || "Signup failed");
  } else {
    // Fallback for non-Axios errors
    console.error("Unexpected error:", error);
    alert("An unexpected error occurred");
  }
},

 }) 


  const onSubmit = (data: FormData) => {
    console.log(data);
     mutation.mutate(data)
      console.log("mutation",data);
  };

  return (
    <div className="flex min-h-screen bg-[#111826] text-white">

      {/* Left Section (SignUp Form) */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-10">
        <div className="bg-[#1f2a38]/70 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-full max-w-[600px]">
          <h2 className="text-3xl text-center mb-2">Create Account</h2>
          <p className="text-sm text-center mb-8 text-gray-400">
            Fill in the details to sign up
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Username */}
            <div>
              <input
                type="text"
                placeholder="Username"
                className="w-full p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("username", { required: "Username is required" })}
              />
              {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username.message}</p>}
            </div>

            {/* Fullname */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="First Name"
                className="w-1/2 p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("fullname.firstname", { required: "First name required" })}
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-1/2 p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("fullname.lastname", { required: "Last name required" })}
              />
            </div>
            {(errors.fullname?.firstname || errors.fullname?.lastname) && (
              <p className="text-red-400 text-xs mt-1">
                {errors.fullname?.firstname?.message || errors.fullname?.lastname?.message}
              </p>
            )}

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 bg-[#374151] rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 transition"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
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
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>
 

            {/* Role */}
           <div className="flex gap-4 mt-2">
             <label className="flex items-center gap-2 cursor-pointer">
               <input
                 type="radio"
                 value="user"
                 {...register("role")}
                 className="accent-indigo-500 w-4 h-4"
                 defaultChecked
               />
               <span>User</span>
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
               <input
                 type="radio"
                 value="seller"
                 {...register("role")}
                 className="accent-indigo-500 w-4 h-4"
               />
               <span>Artist</span>
             </label>
           </div>


<div className="mt-6 flex flex-col items-center">
  {/* <p className="text-gray-400 text-sm mb-3">Or sign up with</p>
   */}
  {/* <GoogleLogin
    onSuccess={(credentialResponse) => {
      if (credentialResponse.credential) {
        const decoded = jwtDecode(credentialResponse.credential);
        console.log("Google user:", decoded);

        // Send token to backend
        fetch("http://localhost:5000/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: credentialResponse.credential }),
        })
          .then((res) => res.json())
          .then((data) => console.log("Backend response:", data));
      }
    }}
    onError={() => console.log("Login Failed")}
  /> */}
</div>

            {/* Submit */}
          
          <button
  type="submit"
  disabled={mutation.isPending}
  className={`w-full cursor-pointer bg-white text-black font-semibold rounded-full py-3 mt-4 transition-transform duration-200 
    ${mutation.isPending 
      ? "opacity-60 cursor-not-allowed" 
      : "hover:bg-gray-200 hover:scale-[1.02]"
    }`}
>
  Sign Up
</button>
            <p className="text-center text-sm mt-4 text-gray-400">
              Already have an account?{" "}
              <Link to="/login" className="text-red-400 hover:text-red-300">
                Log In
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Section (Image + Branding) */}
      <div className="hidden md:flex w-2/3 items-center justify-center relative overflow-hidden">
        <img
          src="/signup.png"
          alt="SignUp Illustration"
          className="w-[80%] max-w-[600px] object-contain rounded-3xl transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent"></div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
          <h2 className="text-2xl font-bold tracking-wide">Create. Inspire. Earn.</h2>
          <p className="text-gray-400 text-sm mt-2">Join the FrAC community today</p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

"use client";

import Image from "next/image";
import OrbitLogo from "@/app/Components/Shared/OrbitLogo";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const handleSignIn = (e) => {
    e.preventDefault();

    console.log("Form submitted!");

    router.push('/Authentication');
  };

  return (
    <div className="flex min-h-screen bg-white">
      <main className="w-full lg:w-1/2 flex flex-col p-8 lg:p-16">
        
        {/* Top Header Section */}
        <div className="flex justify-between items-center max-w-md w-full mx-auto my-auto">
          <OrbitLogo />
          <button 
            type="button"
            className="px-6 py-2 border border-blue-400 text-blue-500 rounded-lg font-medium hover:bg-blue-50 transition-colors"
          >
            Sign Up
          </button>
        </div>

        <div className="max-w-md w-full mx-auto my-auto">
          <div className="mb-10">
            <p className="text-gray-400 text-sm mb-1">Welcome back!!</p>
            <h2 className="text-3xl font-bold text-gray-800">Please Sign In</h2>
          </div>

          <form onSubmit={handleSignIn} className="space-y-6 text-black">
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">Email address</label>
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-blue-600" />
                Remember me
              </label>
              <a href="#" className="text-blue-500 font-semibold hover:underline">I forgot my password</a>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-gradient-to-r from-[#14ADD6] to-[#384295] text-white font-bold rounded-lg shadow-md hover:opacity-90 transition-opacity mt-4"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>

      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="/LoginImages/Depositphotos_412884830_L 1.svg"
          alt="Worker using laptop"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
"use client";
import React, { useState } from 'react';

export default function OtpComponent() {
  const [otp, setOtp] = useState("");
  const length = 5;

  const handleChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    if (val.length <= length) {
      setOtp(val);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6 w-full mx-auto">
      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{5}"
          maxLength={length}
          value={otp}
          onChange={handleChange}
          className="absolute inset-0 opacity-0 cursor-pointer z-10"
          autoFocus
        />

        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((index) => {
            const char = otp[index];
            const isActive = otp.length === index;
            const isFilled = otp.length > index;

            return (
              <div
                key={index}
                className={`w-14 h-16 flex items-center justify-center text-2xl font-bold border-2 rounded-xl transition-all duration-150
                  ${isFilled ? "border-blue-500 text-gray-800" : "border-gray-300 text-transparent"}
                  ${isActive ? "border-blue-400 ring-4 ring-blue-50" : ""}
                `}
              >
                {char || ""}
              </div>
            );
          })}
        </div>
      </div>

      <button className="w-full py-4 bg-gradient-to-r from-[#14ADD6] to-[#384295] text-white font-semibold text-lg rounded-2xl shadow-lg active:scale-95 transition-transform">
        Verify
      </button>
    </div>
  );
}
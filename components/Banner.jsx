import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between md:pl-16 py-14 md:py-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 my-16 rounded-2xl overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30"></div>
      <Image
        className="max-w-56 relative z-10 drop-shadow-2xl"
        src={assets.jbl_soundbox_image}
        alt="jbl_soundbox_image"
      />
      <div className="flex flex-col items-center justify-center text-center space-y-3 px-4 md:px-0 relative z-10">
        <p className="text-orange-400 font-bold text-sm tracking-widest uppercase">Limited Edition</p>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white max-w-[320px] leading-tight">
          Elevate Your Daily Life
        </h2>
        <p className="max-w-[343px] text-gray-400 text-sm">
          From cutting-edge smartphones to premium audio—everything you need in one place
        </p>
        <button className="group flex items-center justify-center gap-2 px-10 py-3 bg-orange-600 hover:bg-orange-700 transition-colors rounded-full text-white font-semibold shadow-lg shadow-orange-600/30 mt-2">
          Shop Now
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
      <Image
        className="hidden md:block max-w-80 relative z-10 drop-shadow-2xl"
        src={assets.md_controller_image}
        alt="md_controller_image"
      />
      <Image
        className="md:hidden relative z-10"
        src={assets.sm_controller_image}
        alt="sm_controller_image"
      />
    </div>
  );
};

export default Banner;
"use client"
import React from "react";
import { assets} from "@/assets/assets";
import Link from "next/link"
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";

const Navbar = () => {

  const { isSeller, router } = useAppContext();

  return (
    <nav className="flex items-center justify-between px-4 md:px-8 lg:px-16 py-4 sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 text-gray-800 shadow-sm transition-all">
      <div onClick={() => router.push('/')} className="cursor-pointer flex items-center gap-1.5 focus:outline-none">
        <span className="text-xl md:text-2xl font-black tracking-tighter text-gray-950 uppercase flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-blue-600 md:w-8 md:h-8">
            <path d="M10.5 18.75a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" />
            <path fillRule="evenodd" d="M8.625.75A3.375 3.375 0 0 0 5.25 4.125v15.75a3.375 3.375 0 0 0 3.375 3.375h6.75a3.375 3.375 0 0 0 3.375-3.375V4.125A3.375 3.375 0 0 0 15.375.75h-6.75ZM7.5 4.125C7.5 3.504 8.004 3 8.625 3H9.75v.375c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V3h1.125c.621 0 1.125.504 1.125 1.125v15.75c0 .621-.504 1.125-1.125 1.125h-6.75A1.125 1.125 0 0 1 7.5 19.875V4.125Z" clipRule="evenodd" />
          </svg>
          The Gadget<span className="text-blue-600">District</span>
        </span>
      </div>
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
          Home
        </Link>
        <Link href="/all-products" className="text-sm font-medium hover:text-blue-600 transition-colors">
          Shop
        </Link>
        <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
          About Us
        </Link>
        <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
          Contact
        </Link>

        {isSeller && <button onClick={() => router.push('/seller')} className="text-xs font-semibold bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-all shadow-sm">Seller Dashboard</button>}

      </div>

      <ul className="hidden md:flex items-center gap-6">
        <button className="hover:scale-110 transition-transform flex items-center justify-center bg-gray-100 p-2 rounded-full border border-gray-200">
          <Image className="w-4 h-4 opacity-70" src={assets.search_icon} alt="search icon" />
        </button>
        <button onClick={() => router.push('/cart')} className="relative hover:scale-110 transition-transform flex items-center justify-center bg-gray-100 p-2 rounded-full border border-gray-200">
          <Image className="w-5 h-5 opacity-70" src={assets.cart_icon} alt="cart icon" />
        </button>
        <button className="flex items-center gap-2 text-sm font-medium hover:text-blue-600 transition-colors">
          <div className="bg-gray-100 p-2 rounded-full border border-gray-200">
            <Image src={assets.user_icon} alt="user icon" className="w-4 h-4 opacity-70" />
          </div>
          Account
        </button>
      </ul>

      <div className="flex items-center md:hidden gap-4">
        {isSeller && <button onClick={() => router.push('/seller')} className="text-xs font-semibold bg-gray-900 text-white px-4 py-1.5 rounded-full shadow-sm">Seller</button>}
        <button onClick={() => router.push('/cart')} className="hover:scale-110 transition-transform flex items-center justify-center bg-gray-100 p-1.5 rounded-full border border-gray-200">
          <Image className="w-5 h-5 opacity-80" src={assets.cart_icon} alt="cart icon" />
        </button>
        <button className="hover:scale-110 transition-transform flex items-center justify-center bg-gray-100 p-1.5 rounded-full border border-gray-200">
          <Image src={assets.user_icon} alt="user icon" className="w-5 h-5 opacity-80" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
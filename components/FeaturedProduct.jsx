import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const products = [
  {
    id: 1,
    image: assets.girl_with_headphone_image,
    title: "Unparalleled Sound",
    description: "Experience crystal-clear audio with premium headphones.",
  },
  {
    id: 2,
    image: assets.girl_with_earphone_image,
    title: "Stay Connected",
    description: "Compact and stylish earphones for every occasion.",
  },
  {
    id: 3,
    image: assets.boy_with_laptop_image,
    title: "Power in Every Pixel",
    description: "Shop the latest laptops for work, gaming, and more.",
  },
];

const FeaturedProduct = () => {
  return (
    <div className="mt-14">
      <div className="flex flex-col pt-14 w-full">
        <div className="flex flex-col items-start w-full">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Featured <span className="text-blue-600">Categories</span></h2>
          <p className="text-gray-500 mt-2 max-w-md">Discover the innovation behind our most sought-after tech</p>
          <div className="w-16 h-1 bg-blue-600 mt-4 mb-4 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
        {products.map(({ id, image, title, description }) => (
          <div key={id} className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <Image
              src={image}
              alt={title}
              className="group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white space-y-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-bold text-2xl lg:text-3xl tracking-tight">{title}</h3>
              <p className="text-sm lg:text-base text-gray-300 leading-relaxed max-w-[280px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                {description}
              </p>
              <button className="flex items-center gap-2 bg-white text-black hover:bg-blue-600 hover:text-white font-semibold transition-all duration-300 px-5 py-2.5 rounded-full shadow-lg mt-2 opacity-0 group-hover:opacity-100 delay-200">
                Shop Collection
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProduct;

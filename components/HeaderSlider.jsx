import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const HeaderSlider = () => {
  const sliderData = [
    {
      id: 1,
      title: "Gadgets you'll love.",
      titleAccent: "Prices you'll trust.",
      offer: "Free Shipping on Orders Above $50!",
      price: "$4.90",
      buttonText: "LEARN MORE",
      imgSrc: assets.girl_with_headphone_image,
      bgColor: "bg-[#E6E9F2]",
    },
    {
      id: 2,
      title: "Unparalleled Sound",
      titleAccent: "Tech you can afford.",
      offer: "Exclusive Gear for Professionals",
      price: "$29.99",
      buttonText: "EXPLORE",
      imgSrc: assets.header_headphone_image,
      bgColor: "bg-blue-50",
    },
    {
      id: 3,
      title: "Elevate Your Gaming",
      titleAccent: "Experience the Best.",
      offer: "New Drops Every Weekend!",
      price: "$199.00",
      buttonText: "SHOP NOW",
      imgSrc: assets.header_playstation_image,
      bgColor: "bg-orange-50",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [sliderData.length]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 pt-6 w-full h-auto lg:h-[480px]">
      {/* Left Slider Section (2/3 of space on desktop) */}
      <div className="relative flex-[2] overflow-hidden rounded-3xl group">
        <div
          className="flex transition-transform duration-1000 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {sliderData.map((slide, index) => (
            <div
              key={slide.id}
              className={`min-w-full h-full flex flex-col md:flex-row items-center px-8 md:px-16 ${slide.bgColor} py-12 md:py-0`}
            >
              <div className="flex flex-col justify-center h-full w-full md:w-1/2 z-10 text-left">
                {/* News Pill */}
                <div className="flex items-center gap-2 mb-6 bg-white/60 backdrop-blur-sm w-fit px-3 py-1.5 rounded-full border border-gray-100 shadow-sm">
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">NEWS</span>
                  <p className="text-[11px] md:text-xs font-semibold text-gray-700 flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors">
                    {slide.offer}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </p>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-[#111827] leading-tight mb-4">
                  {slide.title} <br />
                  <span className="text-gray-400 font-bold">{slide.titleAccent}</span>
                </h1>

                <div className="mb-8">
                  <p className="text-sm font-semibold text-gray-500 mb-1">Starts from</p>
                  <p className="text-3xl font-extrabold text-blue-600">{slide.price}</p>
                </div>

                <button className="w-fit px-8 py-3.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-lg shadow-xl shadow-gray-900/10 transition-all active:scale-95 uppercase tracking-widest">
                  {slide.buttonText}
                </button>
              </div>

              <div className="relative w-full md:w-1/2 h-full flex items-center justify-center mt-8 md:mt-0">
                <Image
                  src={slide.imgSrc}
                  className="w-full h-auto max-w-[320px] md:max-w-[420px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                  alt={slide.title}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Custom Navigation (dots at bottom left for mockup style) */}
        <div className="absolute bottom-8 left-16 flex gap-3 z-20">
          {sliderData.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 ${currentSlide === index ? "w-8 bg-blue-600 shadow-sm" : "w-1.5 bg-gray-300 hover:bg-gray-400"
                }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Right Banner Section (1/3 of space on desktop) */}
      <div className="flex flex-col flex-1 gap-6">
        {/* Top Banner (Orange Theme) */}
        <div className="flex-1 bg-orange-50 rounded-3xl p-8 flex items-center justify-between group cursor-pointer hover:shadow-lg transition-all duration-300 relative overflow-hidden">
           <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div className="z-10 max-w-[120px]">
             <h3 className="text-2xl font-extrabold text-gray-900 leading-tight mb-3">Best products</h3>
             <button className="flex items-center gap-1.5 text-xs font-bold text-orange-600 group-hover:gap-2 transition-all">
               View more
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
               </svg>
             </button>
           </div>
           <div className="relative h-24 w-24 flex-shrink-0">
             <Image src={assets.sony_airbuds_image} className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" alt="best products" />
           </div>
        </div>

        {/* Bottom Banner (Blue Theme) */}
        <div className="flex-1 bg-[#DBEAFE] rounded-3xl p-8 flex items-center justify-between group cursor-pointer hover:shadow-lg transition-all duration-300 relative overflow-hidden">
           <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div className="z-10 max-w-[140px]">
             <h3 className="text-2xl font-extrabold text-gray-900 leading-tight mb-3">20% discounts</h3>
             <button className="flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:gap-2 transition-all">
               View more
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
               </svg>
             </button>
           </div>
           <div className="relative h-28 w-28 flex-shrink-0 -mr-2">
             <Image src={assets.venu_watch_image} className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500" alt="discounts" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderSlider;


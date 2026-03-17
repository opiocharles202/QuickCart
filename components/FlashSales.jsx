'use client'
import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "@/context/AppContext";

const FlashSales = () => {
    const { products } = useAppContext();

    // Pick discounted products (where offerPrice < price)
    const flashItems = products.filter(p => p.offerPrice < p.price).slice(0, 6);

    // Countdown timer - resets every 24 hours
    const getTimeRemaining = () => {
        const now = new Date();
        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);
        const diff = endOfDay - now;
        return {
            hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diff / (1000 * 60)) % 60),
            seconds: Math.floor((diff / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeRemaining());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    if (flashItems.length === 0) return null;

    return (
        <div className="flex flex-col pt-12 w-full">
            {/* Header Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gradient-to-r from-orange-600 to-red-500 rounded-xl p-5 md:p-6 shadow-md">
                <div className="flex items-center gap-3 mb-3 sm:mb-0">
                    <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-yellow-300 animate-pulse">
                            <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clipRule="evenodd" />
                        </svg>
                        <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">Flash Sales</h2>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-white/80 text-sm font-medium mr-2">Time Left:</span>
                    <div className="flex items-center gap-1.5">
                        <div className="bg-white text-gray-900 font-bold text-lg px-3 py-1.5 rounded-lg min-w-[48px] text-center shadow-inner">
                            {String(timeLeft.hours).padStart(2, '0')}
                        </div>
                        <span className="text-white font-bold text-xl">:</span>
                        <div className="bg-white text-gray-900 font-bold text-lg px-3 py-1.5 rounded-lg min-w-[48px] text-center shadow-inner">
                            {String(timeLeft.minutes).padStart(2, '0')}
                        </div>
                        <span className="text-white font-bold text-xl">:</span>
                        <div className="bg-white text-gray-900 font-bold text-lg px-3 py-1.5 rounded-lg min-w-[48px] text-center shadow-inner">
                            {String(timeLeft.seconds).padStart(2, '0')}
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Row */}
            <div className="flex overflow-x-auto hide-scrollbar gap-4 md:gap-6 mt-6 pb-4 w-full snap-x snap-mandatory">
                {flashItems.map((product, index) => (
                    <div key={index} className="snap-start flex-shrink-0">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlashSales;

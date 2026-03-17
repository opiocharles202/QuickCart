import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const categories = [
    { id: 1, name: "Smartphones", image: assets.samsung_s23phone_image },
    { id: 2, name: "Earphones", image: assets.apple_earphone_image },
    { id: 3, name: "Headphones", image: assets.bose_headphone_image },
    { id: 4, name: "Watches", image: assets.venu_watch_image },
    { id: 5, name: "Cameras", image: assets.cannon_camera_image },
    { id: 6, name: "Laptops", image: assets.macbook_image },
    { id: 7, name: "Gaming", image: assets.playstation_image },
    { id: 8, name: "Audio", image: assets.jbl_soundbox_image },
];

const Categories = () => {
    const { router } = useAppContext();

    return (
        <div className="flex flex-col pt-12 w-full">
            <div className="flex w-full items-center justify-between bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex gap-4 md:gap-8 overflow-x-auto hide-scrollbar w-full pb-4 items-start snap-x snap-mandatory">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => router.push("/all-products")}
                            className="flex flex-col items-center justify-start min-w-[80px] md:min-w-[110px] cursor-pointer group snap-center"
                        >
                            <div className="w-16 h-16 md:w-24 md:h-24 mb-3 relative flex items-center justify-center overflow-hidden rounded-full bg-gray-50 border-2 border-transparent group-hover:border-orange-500 group-hover:shadow-md transition-all duration-300 p-3">
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    className="object-contain group-hover:scale-110 transition duration-300 mix-blend-multiply w-full h-full"
                                />
                            </div>
                            <p className="font-semibold text-gray-800 text-xs md:text-sm text-center line-clamp-2 md:line-clamp-1 group-hover:text-orange-600 transition-colors">
                                {cat.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;

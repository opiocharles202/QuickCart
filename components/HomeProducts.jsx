import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "@/context/AppContext";

const HomeProducts = () => {

  const { products, router } = useAppContext()

  return (
    <div className="flex flex-col pt-14 w-full">
      <div className="flex flex-col items-start w-full">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Popular <span className="text-blue-600">Products</span></h2>
        <p className="text-gray-500 mt-2 max-w-md">Handpicked gadgets to elevate your tech experience</p>
        <div className="w-16 h-1 bg-blue-600 mt-4 mb-4 rounded-full"></div>
      </div>
      <div className="flex overflow-x-auto hide-scrollbar gap-4 md:gap-6 mt-6 pb-8 w-full snap-x snap-mandatory">
        {products.map((product, index) => (
            <div key={index} className="snap-start flex-shrink-0">
                <ProductCard product={product} />
            </div>
        ))}
      </div>
      <button onClick={() => { router.push('/all-products') }} className="mt-8 px-10 py-3 bg-gray-900 text-white text-sm font-semibold rounded-full shadow-md hover:bg-gray-800 hover:shadow-lg transition-all self-center">
        See more
      </button>
    </div>
  );
};

export default HomeProducts;

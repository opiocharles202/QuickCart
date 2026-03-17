import React from 'react'
import { assets } from '@/assets/assets'
import Image from 'next/image';
import { useAppContext } from '@/context/AppContext';

const ProductCard = ({ product }) => {

    const { currency, router } = useAppContext()

    return (
        <div
            onClick={() => { router.push('/product/' + product._id); scrollTo(0, 0) }}
            className="flex flex-col items-start gap-2 max-w-[220px] w-full cursor-pointer bg-white rounded-xl p-3 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 group"
        >
            <div className="relative bg-gray-50 rounded-lg w-full h-48 flex items-center justify-center overflow-hidden">
                <Image
                    src={product.image[0]}
                    alt={product.name}
                    className="group-hover:scale-110 transition-transform duration-500 object-contain w-4/5 h-4/5 mix-blend-multiply"
                    width={800}
                    height={800}
                />
                <button className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors z-10 duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400 hover:text-red-500">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                    </svg>
                </button>
                {product.offerPrice < product.price && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                        Sale
                    </span>
                )}
            </div>

            <div className="flex flex-col w-full mt-2">
                <p className="text-sm md:text-base font-semibold text-gray-900 w-full truncate">{product.name}</p>
                <p className="w-full text-xs text-gray-500 mt-1 line-clamp-1">{product.description}</p>
                
                <div className="flex items-center justify-between w-full mt-2">
                    <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded text-[10px] font-medium text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-yellow-400">
                           <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                        </svg>
                        <span>4.5</span>
                    </div>
                    {product.offerPrice < product.price ? (
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-bold text-gray-900">{currency}{product.offerPrice}</span>
                            <span className="text-[10px] text-gray-400 line-through">{currency}{product.price}</span>
                        </div>
                    ) : (
                        <span className="text-sm font-bold text-gray-900">{currency}{product.offerPrice}</span>
                    )}
                </div>

                <button className="mt-3 w-full py-2 bg-gray-900 text-white text-xs font-medium rounded-lg transition-all duration-300 shadow-sm hover:bg-blue-600 max-sm:bg-gray-100 max-sm:text-gray-900 max-sm:hover:bg-gray-200 max-sm:py-1.5 border border-transparent max-sm:border-gray-200">
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default ProductCard
"use client"
import { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useParams } from "next/navigation";
import Loading from "@/components/Loading";
import { useAppContext } from "@/context/AppContext";
import React from "react";

const Product = () => {

    const { id } = useParams();

    const { products, router, addToCart } = useAppContext()

    const [mainImage, setMainImage] = useState(null);
    const [productData, setProductData] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    const fetchProductData = async () => {
        const product = products.find(product => product._id === id);
        setProductData(product);
        if (product && product.colors && product.colors.length > 0) {
            setSelectedColor(product.colors[0]);
        }
    }

    useEffect(() => {
        fetchProductData();
    }, [id, products.length])

    return productData ? (
        <>
            <Navbar />
            <div className="px-4 md:px-8 lg:px-16 pt-10 pb-16 space-y-16">

                {/* 3-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column: Image Gallery (col-span-12 or 5) */}
                    <div className="lg:col-span-5 flex flex-col-reverse md:flex-row gap-4">
                        {/* Thumbnails */}
                        <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[400px] hide-scrollbar">
                            {productData.image.map((image, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() => setMainImage(image)}
                                    onClick={() => setMainImage(image)}
                                    className={`cursor-pointer border-2 rounded-lg overflow-hidden flex-shrink-0 w-16 h-16 bg-gray-50 flex items-center justify-center p-1 ${(mainImage || productData.image[0]) === image ? "border-black" : "border-transparent hover:border-gray-300"
                                        }`}
                                >
                                    <Image
                                        src={image}
                                        alt="Thumbnail"
                                        className="w-full h-full object-contain mix-blend-multiply"
                                        width={80}
                                        height={80}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="flex-1 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center p-6 h-[300px] sm:h-[400px] lg:h-[450px]">
                            <Image
                                src={mainImage || productData.image[0]}
                                alt="Main Product"
                                className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-300 max-h-full"
                                width={600}
                                height={600}
                                priority
                            />
                        </div>
                    </div>

                    {/* Middle Column: Details (col-span-12 lg:col-span-4) */}
                    <div className="lg:col-span-4 flex flex-col">
                        <h1 className="text-2xl md:text-3xl font-medium text-gray-900 leading-tight">
                            {productData.name}
                        </h1>

                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-0.5 text-yellow-400">
                                {/* Simulated stars */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.9998 17l-5.873 3.088 1.121-6.541L2.488 8.943l6.568-.954L11.9998 2l2.943 5.989 6.568.954-4.759 4.604 1.121 6.541z" /></svg>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.9998 17l-5.873 3.088 1.121-6.541L2.488 8.943l6.568-.954L11.9998 2l2.943 5.989 6.568.954-4.759 4.604 1.121 6.541z" /></svg>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.9998 17l-5.873 3.088 1.121-6.541L2.488 8.943l6.568-.954L11.9998 2l2.943 5.989 6.568.954-4.759 4.604 1.121 6.541z" /></svg>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.9998 17l-5.873 3.088 1.121-6.541L2.488 8.943l6.568-.954L11.9998 2l2.943 5.989 6.568.954-4.759 4.604 1.121 6.541z" /></svg>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-gray-400"><path d="M12 17l-5.873 3.088 1.121-6.541L2.488 8.943l6.568-.954L12 2l2.943 5.989 6.568.954-4.759 4.604 1.121 6.541z" /></svg>
                            </div>
                            <span className="text-blue-600 hover:text-orange-700 cursor-pointer text-sm font-medium transition ml-1">
                                4.5
                            </span>
                        </div>

                        <hr className="bg-gray-200 mt-4 mb-5" />

                        <div className="flex flex-col mb-4 gap-1">
                            <span className="text-red-700 font-medium text-lg">
                                -20% <span className="text-3xl text-black font-semibold ml-2">${productData.offerPrice}</span>
                            </span>
                            <span className="text-sm font-normal text-gray-500">
                                List Price: <span className="line-through">${productData.price}</span>
                            </span>
                        </div>

                        {/* Color Variations */}
                        {productData.colors && productData.colors.length > 0 && (
                            <div className="mb-6">
                                <p className="text-gray-900 font-bold mb-2 text-sm">Color: <span className="font-normal text-gray-700">{selectedColor}</span></p>
                                <div className="flex flex-wrap gap-3">
                                    {productData.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedColor(color)}
                                            className={`h-10 px-4 rounded-full border text-sm font-medium transition ${selectedColor === color ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-700 hover:border-gray-400'
                                                }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <hr className="bg-gray-200 mb-5" />

                        {/* Specs Grid */}
                        <div className="mb-6 text-sm pt-2">
                            <h3 className="font-bold text-base mb-3 text-gray-900">Technical Specifications</h3>
                            <div className="grid grid-cols-12 gap-y-2">
                                <div className="col-span-4 font-semibold text-gray-800">Brand</div>
                                <div className="col-span-8 text-gray-700">QuickCart Global</div>

                                <div className="col-span-4 font-semibold text-gray-800">Category</div>
                                <div className="col-span-8 text-gray-700">{productData.category}</div>

                                {productData.specs && Object.entries(productData.specs).map(([key, value]) => (
                                    <React.Fragment key={key}>
                                        <div className="col-span-4 font-semibold text-gray-800">{key}</div>
                                        <div className="col-span-8 text-gray-700">{value}</div>
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>

                        <hr className="bg-gray-200 mb-5" />

                        {/* About this item feature points */}
                        <div className="text-sm text-gray-900 leading-relaxed mb-6">
                            <h3 className="font-bold text-base mb-2">About this item</h3>
                            <ul className="list-disc pl-5 space-y-1.5 marker:text-black">
                                <li>{productData.description}</li>
                                <li>Premium build quality and elegant design.</li>
                                <li>Durable materials meant for everyday usage.</li>
                                <li>Compatible with universal configurations.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Buy Box (col-span-12 lg:col-span-3) */}
                    <div className="lg:col-span-3">
                        <div className="border border-gray-300 rounded-lg p-5 flex flex-col hover:shadow-lg transition-shadow bg-white sticky top-10">

                            <p className="text-3xl font-semibold mb-3">${productData.offerPrice}</p>

                            <div className="text-sm text-gray-600 mb-4 space-y-1">
                                <p>No Import Fees Deposit & <span className="text-blue-600">FREE Shipping</span> to your location.</p>
                                <p><strong>Delivery Options</strong> <br /> Get it by Tomorrow</p>
                            </div>

                            <p className="text-green-700 text-lg font-medium mb-5">In Stock</p>

                            <div className="space-y-3 mt-auto">
                                <button
                                    onClick={() => addToCart(productData._id)}
                                    className="w-full py-2.5 rounded-full bg-[#FFD814] text-black hover:bg-[#F7CA00] shadow-sm text-sm font-medium transition"
                                >
                                    Add to Cart
                                </button>
                                <button
                                    onClick={() => { addToCart(productData._id); router.push('/cart') }}
                                    className="w-full py-2.5 rounded-full bg-[#FFA41C] text-black hover:bg-[#FA8900] shadow-sm text-sm font-medium transition"
                                >
                                    Buy Now
                                </button>
                            </div>

                            <div className="mt-5 text-xs text-gray-500 space-y-2 grid grid-cols-12 gap-x-2">
                                <div className="col-span-4">Ships from</div>
                                <div className="col-span-8 text-gray-700">QuickCart Global</div>

                                <div className="col-span-4">Sold by</div>
                                <div className="col-span-8 text-gray-700">QuickCart</div>

                                <div className="col-span-4">Returns</div>
                                <div className="col-span-8 text-blue-600 hover:text-orange-700 cursor-pointer">
                                    30-day refund/replacement
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Frequently Bought Together Bundle */}
                {products.length > 1 && (
                    <div className="border-t border-gray-200 pt-10 pb-4">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently bought together</h2>
                        <div className="flex flex-col md:flex-row items-center gap-6 p-6 border border-gray-200 rounded-xl bg-gray-50/50">
                            <div className="flex items-center gap-4">
                                <div className="w-28 h-28 bg-white border border-gray-200 rounded-lg flex items-center justify-center p-2">
                                    <Image src={productData.image[0]} alt="Item 1" width={100} height={100} className="w-auto h-full object-contain mix-blend-multiply" />
                                </div>
                                <span className="text-3xl text-gray-400 font-light">+</span>
                                <div className="w-28 h-28 bg-white border border-gray-200 rounded-lg flex items-center justify-center p-2">
                                    <Image src={products.find(p => p._id !== productData._id)?.image[0] || products[0].image[0]} alt="Item 2" width={100} height={100} className="w-auto h-full object-contain mix-blend-multiply" />
                                </div>
                            </div>

                            <div className="flex flex-col ml-0 md:ml-6 text-center md:text-left">
                                <div className="text-gray-800 text-sm mb-1 line-clamp-2 w-full max-w-sm">
                                    <span className="font-semibold">{productData.name}</span> + <span className="underline">{products.find(p => p._id !== productData._id)?.name || products[0].name}</span>
                                </div>
                                <p className="text-2xl font-bold text-black mb-3">
                                    ${(productData.offerPrice + (products.find(p => p._id !== productData._id)?.offerPrice || products[0].offerPrice)).toFixed(2)}
                                </p>
                                <button className="px-6 py-2.5 bg-[#FFD814] hover:bg-[#F7CA00] text-black font-medium text-sm rounded-full shadow-sm transition max-w-fit mx-auto md:mx-0">
                                    Add both to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Enhanced Premium A+ Content */}
                <div className="flex flex-col gap-12 border-t border-gray-200 pt-12">
                    {/* Persuasive Feature Highlights */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Premium Quality</h3>
                            <p className="text-sm text-gray-600">Built with top-tier materials for maximum durability.</p>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Fast Shipping</h3>
                            <p className="text-sm text-gray-600">Get it delivered safely to your door in 24-48 hours.</p>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Secure Checkout</h3>
                            <p className="text-sm text-gray-600">Your payment information is processed safely.</p>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">30-Day Returns</h3>
                            <p className="text-sm text-gray-600">Not satisfied? Return it within 30 days for a full refund.</p>
                        </div>
                    </div>

                    {/* Rich Image Layout Segment */}
                    <div className="flex flex-col md:flex-row items-center gap-10 bg-gray-50 rounded-2xl overflow-hidden mt-6">
                        <div className="md:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">Designed for the Modern Lifestyle</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {productData.description} This {productData.category.toLowerCase()} represents the pinnacle of engineering,
                                combining elegant aesthetics with unmatched performance to elevate your everyday routines.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-gray-800 font-medium">
                                    <div className="w-2 h-2 rounded-full bg-black"></div> Intelligent capability
                                </li>
                                <li className="flex items-center gap-3 text-gray-800 font-medium">
                                    <div className="w-2 h-2 rounded-full bg-black"></div> Long-lasting durability
                                </li>
                                <li className="flex items-center gap-3 text-gray-800 font-medium">
                                    <div className="w-2 h-2 rounded-full bg-black"></div> Unrivaled comfort
                                </li>
                            </ul>
                        </div>
                        <div className="md:w-1/2 bg-white flex items-center justify-center p-10 h-full min-h-[400px]">
                            {/* Uses the 2nd image if available, else 1st */}
                            <Image
                                src={productData.image[1] || productData.image[0]}
                                alt="Lifestyle"
                                className="w-full h-auto max-h-[400px] object-contain hover:scale-105 transition duration-500"
                                width={600}
                                height={600}
                            />
                        </div>
                    </div>
                </div>

                {/* Below the Fold: Featured Products */}
                <div className="flex flex-col items-center pt-8 border-t border-gray-200">
                    <div className="flex flex-col items-center mb-6">
                        <p className="text-2xl font-medium">Similar <span className="font-semibold text-black">Items</span></p>
                        <div className="w-16 h-0.5 bg-black mt-2"></div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-2 w-full">
                        {products.slice(0, 5).map((product, index) => <ProductCard key={index} product={product} />)}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    ) : <Loading />
};

export default Product;
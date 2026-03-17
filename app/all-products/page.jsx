'use client'
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAppContext } from "@/context/AppContext";

const AllProducts = () => {

    const { products } = useAppContext();

    return (
        <>
            <Navbar />
            <div className="flex flex-col items-start px-4 md:px-8 lg:px-16">
                <div className="flex flex-col items-start pt-14 w-full">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">All <span className="text-blue-600">Products</span></h2>
                    <p className="text-gray-500 mt-2">Browse our complete collection of premium tech accessories</p>
                    <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 flex-col items-center gap-6 mt-12 pb-14 w-full">
                    {products.map((product, index) => <ProductCard key={index} product={product} />)}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default AllProducts;

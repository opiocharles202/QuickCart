'use client'
import React from "react";
import HeaderSlider from "@/components/HeaderSlider";
import HomeProducts from "@/components/HomeProducts";
import Banner from "@/components/Banner";
import NewsLetter from "@/components/NewsLetter";
import FeaturedProduct from "@/components/FeaturedProduct";
import Categories from "@/components/Categories";
import TopSellingProducts from "@/components/TopSellingProducts";
import FlashSales from "@/components/FlashSales";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="px-4 md:px-8 lg:px-16">
        <HeaderSlider />
        <Categories />
        <FlashSales />
        <HomeProducts />
        <FeaturedProduct />
        <TopSellingProducts />
        <Banner />
        <NewsLetter />
      </div>
      <Footer />
    </>
  );
};

export default Home;

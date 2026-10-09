'use client';
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import HeroOptimized from "@/components/home/HeroOptimized";
import TourCategories from "@/components/home/TourCategories";

// Below-fold sections loaded lazily to reduce initial JS bundle
const CarRentalShowcase = dynamic(() => import("@/components/home/CarRentalShowcase"));
const SpecialEventBanners = dynamic(() => import("@/components/home/SpecialEvent"));
const OptimizedFeaturedTours = dynamic(() => import("@/components/home/OptimizedFeaturedTours"));
// import NewsletterSection from '@/component/common/NewsletterSection';

const HomePage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);

    // Set document title
    document.title = "Lanka Travel Bee - Discover the Beauty of Sri Lanka";
  }, []);

  return (
    <>
      

      <main>
        {/* Hero Section - Now Optimized */}
        <HeroOptimized />

        {/* Car Rental Showcase */}
        <CarRentalShowcase />

        {/* Tour Categories */}
        <TourCategories />

        <SpecialEventBanners />

        {/* Featured Tours - Now Optimized */}
        <OptimizedFeaturedTours />

        {/* Destination Highlights */}
        {/* <DestinationHighlights /> */}

        {/* Testimonials */}
        {/* <Testimonials /> */}

        {/* Recent Blogs */}
        {/* <RecentBlogs /> */}

        {/* Newsletter Section */}
        {/* <NewsletterSection /> */}
      </main>
    </>
  );
};

export default HomePage;

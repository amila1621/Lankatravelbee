'use client';
import React, { useEffect } from "react";
import HeroOptimized from "@/components/home/HeroOptimized";
import TourCategories from "@/components/home/TourCategories";
import OptimizedFeaturedTours from "@/components/home/OptimizedFeaturedTours";
import CarRentalShowcase from "@/components/home/CarRentalShowcase";
import DestinationHighlights from "@/components/home/DestinationHighlights";
import Testimonials from "@/components/home/Testimonials";
import RecentBlogs from "@/components/home/RecentBlogs";
import SpecialEventBanners from "@/components/home/SpecialEvent";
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

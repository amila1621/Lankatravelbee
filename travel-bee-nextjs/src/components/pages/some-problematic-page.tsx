'use client';
import React, { useEffect } from 'react';
import Hero from '@/components/home/Hero';
import TourCategories from '@/components/home/TourCategories';
import FeaturedTours from '@/components/home/FeaturedTours';
import CarRentalShowcase from '@/components/home/CarRentalShowcase';
import DestinationHighlights from '@/components/home/DestinationHighlights';
import Testimonials from '@/components/home/Testimonials';
import RecentBlogs from '@/components/home/RecentBlogs';
import SpecialEventBanners from '../../components/home/SpecialEvent';
// import NewsletterSection from '@/component/common/NewsletterSection';

const HomePage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Set document title
    document.title = 'Lanka Travel Bee - Discover the Beauty of Sri Lanka';
  }, []);

  return (
    <>
      
      
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Tour Categories */}
        <TourCategories />

        <SpecialEventBanners />
        
        {/* Car Rental Showcase */}
        <CarRentalShowcase />
        
        {/* Featured Tours */}
        <FeaturedTours />
        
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
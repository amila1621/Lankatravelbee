import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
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
      <Helmet>
        <title>Lanka Travel Bee - Discover the Beauty of Sri Lanka</title>
        <meta name="description" content="Experience the beauty of Sri Lanka with personalized tours, car rentals, and authentic local experiences. Plan your perfect Sri Lanka adventure with Lanka Travel Bee." />
        <meta name="keywords" content="Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, travel packages, Sri Lanka vacation, Sri Lanka tourism" />
      </Helmet>
      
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
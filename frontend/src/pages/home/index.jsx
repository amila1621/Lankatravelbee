import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import HeroOptimized from "@/components/home/HeroOptimized";
import TourCategories from "@/components/home/TourCategories";
import OptimizedFeaturedTours from "@/components/home/OptimizedFeaturedTours";
import CarRentalShowcase from "@/components/home/CarRentalShowcase";
import DestinationHighlights from "@/components/home/DestinationHighlights";
import Testimonials from "@/components/home/Testimonials";
import RecentBlogs from "@/components/home/RecentBlogs";
import SpecialEventBanners from "../../components/home/SpecialEvent";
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
      <Helmet>
        <title>Sri Lanka Tour Packages & Car and Driver Hire - Lanka Travel Bee</title>
        <meta
          name="description"
          content="Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka."
        />
        <meta
          name="keywords"
          content="Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, travel packages, Sri Lanka vacation, Sri Lanka tourism, driver hire"
        />
      </Helmet>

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

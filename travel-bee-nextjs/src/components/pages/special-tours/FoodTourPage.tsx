import React from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/common/Breadcrumb';

const FoodTourPage = () => {
  return (
    <>
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero section */}
        <div className="bg-lime-500 rounded-2xl p-8 text-white mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Authentic Food Tour</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Experience the taste of Sri Lanka through a guided culinary adventure</p>
          <Link href="/request-quote" className="bg-white text-lime-600 px-6 py-3 rounded-full font-medium hover:bg-lime-50 transition-colors inline-block">
            Book This Experience
          </Link>
        </div>

        {/* Editorial intro */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">A Culinary Journey Through Sri Lanka</h2>
          <p className="text-gray-600 mb-4">
            Sri Lankan cuisine is one of the most underrated food cultures in the world. Bold, aromatic, and built on a foundation of coconut milk, freshly ground spices, and tropical produce, it draws from centuries of trade influence — Arab, Malay, Dutch, Portuguese, and British — while remaining unmistakably its own. For food lovers, a visit to Sri Lanka without exploring its kitchens and markets is a journey half-taken.
          </p>
          <p className="text-gray-600 mb-4">
            Lanka Travel Bee&apos;s Authentic Food Tour is designed for travellers who eat to discover. Starting in the streets of Negombo — famous for its fresh seafood and Dutch-influenced cakes — our guides take you through family-run eateries, spice markets, and local canteens where the real Sri Lanka eats. You won&apos;t find tourist menus here. Instead, expect plates of string hoppers with coconut sambol at dawn, spit-roasted fish wrapped in banana leaf from beachside vendors, and slow-cooked black curry that has been simmering since 5am.
          </p>
          <p className="text-gray-600 mb-4">
            Our guides are not just knowledgeable — they grew up eating this food. They know the aunty in the Pettah market who makes the best pol roti, and the humble lunch room near Colombo Fort where office workers have eaten the same beef curry for 40 years. This human connection transforms a meal into a cultural experience that no restaurant or cooking class can replicate.
          </p>
          <p className="text-gray-600 mb-4">
            The tour can be customised to your dietary needs. Vegetarian and vegan travellers will be surprised by the extraordinary depth and variety of Sri Lanka&apos;s plant-based food tradition — from jackfruit preparations that predate modern meat alternatives by centuries, to fresh coconut chutneys and dhal curries that form the everyday backbone of the local diet. We adapt every tour to your preferences so you leave full, satisfied, and with a deeper understanding of Sri Lankan life.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-10 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About this Experience</h2>
            <p className="text-gray-600 mb-4">
              Immerse yourself in the rich flavors and culinary traditions of Sri Lanka. Our authentic food tour takes you through local markets, street food stalls, and family-run eateries to sample the best Sri Lankan cuisine.
            </p>
            <p className="text-gray-600 mb-4">
              Led by experienced local guides, you&apos;ll learn about the history and cultural significance behind each dish while enjoying the vibrant atmosphere of Sri Lankan food scenes.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Highlights</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Visit 5–7 different food spots in one tour
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Taste authentic Sri Lankan curries, hoppers, and street food
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Learn about local spices and cooking techniques
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Receive a small recipe book of Sri Lankan classics
              </li>
            </ul>
          </div>

          <div>
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Tour Details</h3>
              <div className="space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Duration</span>
                  <span className="text-gray-800 font-medium">4 hours</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Group Size</span>
                  <span className="text-gray-800 font-medium">Max 8 people</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Includes</span>
                  <span className="text-gray-800 font-medium">All food &amp; drinks</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Price</span>
                  <span className="text-gray-800 font-medium">From 45 USD per person</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">Schedule</span>
                  <span className="text-gray-800 font-medium">Daily at 10am &amp; 4pm</span>
                </div>
              </div>
            </div>

            <Link href="/request-quote" className="block w-full text-center bg-lime-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-lime-600 transition-colors">
              Reserve Your Spot
            </Link>
          </div>
        </div>

        {/* What you will taste */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">What You Will Taste</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-lime-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-lime-800 mb-2">Morning Bites</h3>
              <p className="text-gray-600 text-sm">Egg hoppers, string hoppers, pol roti, dhal curry, coconut sambol, and fresh Milo or tea with treacle.</p>
            </div>
            <div className="bg-lime-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-lime-800 mb-2">Street &amp; Market</h3>
              <p className="text-gray-600 text-sm">Isso vade (prawn lentil fritters), kottu roti at a roadside kadé, fresh king coconut, and spiced cashews from market stalls.</p>
            </div>
            <div className="bg-lime-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-lime-800 mb-2">Main Meals</h3>
              <p className="text-gray-600 text-sm">Rice and curry plates with black pork curry, white fish ambulthiyal, jackfruit achcharu, and gotukola sambol.</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Is the food tour suitable for vegetarians and vegans?</h3>
              <p className="text-gray-600">Yes. Sri Lanka has a rich plant-based food tradition. We tailor every tour itinerary to your dietary requirements with no compromise on flavour or authenticity.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">How spicy is the food?</h3>
              <p className="text-gray-600">Sri Lankan food can be very spicy. Our guides always explain heat levels before each dish and can request milder preparations from vendors when needed. We want every bite to be enjoyable.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Do I need to have a big appetite?</h3>
              <p className="text-gray-600">The tour is designed as a series of small tastings, not full meals. You&apos;ll sample widely rather than eat heavily, so a normal appetite is perfectly fine.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-lime-50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-lime-800 mb-3">Ready to Eat Your Way Through Sri Lanka?</h2>
          <p className="text-lime-700 mb-6 max-w-xl mx-auto">Contact Lanka Travel Bee to book your food tour or discuss a custom culinary itinerary.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-lime-500 text-white px-8 py-3 rounded-full font-medium hover:bg-lime-600 transition-colors inline-block">
              Book Now
            </Link>
            <Link href="/contact" className="border border-lime-500 text-lime-600 px-8 py-3 rounded-full font-medium hover:bg-lime-50 transition-colors inline-block">
              Ask a Question
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default FoodTourPage;

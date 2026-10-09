import React from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/common/Breadcrumb';

const WellnessProgramPage = () => {
  return (
    <>
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero section */}
        <div className="bg-teal-500 rounded-2xl p-8 text-white mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Wellness Program</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Rejuvenate your mind, body, and soul with our holistic wellness experiences in Sri Lanka</p>
          <Link href="/request-quote" className="bg-white text-teal-600 px-6 py-3 rounded-full font-medium hover:bg-teal-50 transition-colors inline-block">
            Book This Experience
          </Link>
        </div>

        {/* Editorial intro */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Discover Healing in Sri Lanka</h2>
          <p className="text-gray-600 mb-4">
            Sri Lanka has been a destination for healing and rejuvenation for thousands of years. Long before wellness tourism became a global trend, the island&apos;s ancient Ayurvedic tradition — rooted in over 3,000 years of knowledge — was treating ailments of the body and spirit with the island&apos;s abundant natural herbs, oils, and therapies. Today, Lanka Travel Bee brings this timeless wisdom together with modern wellness practices to create a truly transformative experience.
          </p>
          <p className="text-gray-600 mb-4">
            Our Wellness Program is designed for travellers who want more than sightseeing. Whether you&apos;re recovering from burnout, seeking a digital detox, or simply craving stillness in a busy life, Sri Lanka offers the perfect backdrop: pristine beaches, lush highland forests, and warm, welcoming communities. Our experienced wellness facilitators guide you through a personalised programme that harmonises ancient practices with your individual needs.
          </p>
          <p className="text-gray-600 mb-4">
            Based in Negombo — a coastal town known for its calm lagoons and fishing heritage — Lanka Travel Bee coordinates wellness retreats held in beachside resorts, mountain lodges near Kandy, or boutique eco-retreats in the hill country around Ella. Every programme includes authentic Ayurvedic consultations, daily yoga and breathwork, and nourishing plant-based meals prepared by local cooks using seasonal ingredients.
          </p>
          <p className="text-gray-600 mb-4">
            Unlike package wellness resorts, our approach is deeply personal. Before your programme begins, our senior wellness coordinator contacts you to understand your goals, health conditions, and preferences. We then design a day-by-day schedule that may include Shirodhara oil therapy, herbal steam baths, guided meditation at sunrise, forest bathing in the Sinharaja rainforest, or silent retreats at ancient Buddhist monasteries. The result is a programme that feels crafted for you — not a crowd.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-10 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About this Program</h2>
            <p className="text-gray-600 mb-4">
              Our wellness program combines traditional Sri Lankan healing practices with modern wellness techniques to create a truly restorative experience. Whether you&apos;re seeking relaxation, rejuvenation, or a deeper connection to yourself, our program offers various practices to nourish your wellbeing.
            </p>
            <p className="text-gray-600 mb-4">
              Led by experienced practitioners, you&apos;ll participate in yoga sessions, meditation, Ayurvedic treatments, and mindfulness practices in serene natural settings.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Highlights</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Daily yoga and meditation sessions
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Traditional Ayurvedic treatments and consultations
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Nutrient-rich, plant-based meals using local ingredients
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Nature walks and mindfulness practices
              </li>
            </ul>
          </div>

          <div>
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Program Details</h3>
              <div className="space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Duration</span>
                  <span className="text-gray-800 font-medium">3, 5, or 7 days</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Group Size</span>
                  <span className="text-gray-800 font-medium">Max 12 people</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Includes</span>
                  <span className="text-gray-800 font-medium">All sessions, meals &amp; treatments</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Price</span>
                  <span className="text-gray-800 font-medium">From 120 USD per day</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">Location</span>
                  <span className="text-gray-800 font-medium">Beachside retreat center</span>
                </div>
              </div>
            </div>

            <Link href="/request-quote" className="block w-full text-center bg-teal-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-teal-600 transition-colors">
              Check Availability
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Do I need prior yoga experience?</h3>
              <p className="text-gray-600">No experience is needed. Our instructors cater to all levels from complete beginners to advanced practitioners. Sessions are adapted to your individual ability and comfort.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">What is included in the Ayurvedic consultation?</h3>
              <p className="text-gray-600">Your consultation is conducted by a qualified Ayurvedic physician who assesses your Prakriti (body constitution) and current health status. Based on this, they recommend personalised treatments, dietary guidance, and herbal preparations for your stay.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Can I combine the wellness programme with sightseeing?</h3>
              <p className="text-gray-600">Absolutely. Many guests prefer a hybrid itinerary — mornings devoted to wellness practice and afternoons exploring nearby cultural sites, beaches, or national parks. We build the schedule around your preferences.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Is this programme suitable for solo travellers?</h3>
              <p className="text-gray-600">Yes. Many of our wellness guests are solo travellers seeking restoration and personal growth. Our team provides full support from airport pickup to daily check-ins throughout your stay.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-teal-50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-teal-800 mb-3">Ready to Begin Your Wellness Journey?</h2>
          <p className="text-teal-700 mb-6 max-w-xl mx-auto">Contact our wellness coordinator today to discuss your goals and design a personalised retreat in Sri Lanka.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-teal-500 text-white px-8 py-3 rounded-full font-medium hover:bg-teal-600 transition-colors inline-block">
              Request a Quote
            </Link>
            <Link href="/contact" className="border border-teal-500 text-teal-600 px-8 py-3 rounded-full font-medium hover:bg-teal-50 transition-colors inline-block">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default WellnessProgramPage;

'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Review {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
  country: string;
}

interface TourTrustSignalsProps {
  tourId: string;
  tourTitle: string;
}

const TourTrustSignals: React.FC<TourTrustSignalsProps> = ({ tourId, tourTitle }) => {
  const [recentBookings, setRecentBookings] = useState<Array<{
    name: string;
    country: string;
    timeAgo: string;
  }>>([]);

  // Mock data - replace with real API calls
  const reviews: Review[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: '/images/avatars/sarah.jpg',
      rating: 5,
      comment: 'Absolutely incredible experience! The guide was knowledgeable and the sights were breathtaking. Highly recommend this tour to anyone visiting Sri Lanka.',
      date: '2024-01-15',
      country: 'United States'
    },
    {
      id: '2',
      name: 'Marco Silva',
      avatar: '/images/avatars/marco.jpg',
      rating: 5,
      comment: 'Perfect organization and amazing destinations. The driver was professional and the accommodations exceeded expectations.',
      date: '2024-01-10',
      country: 'Brazil'
    },
    {
      id: '3',
      name: 'Emma Thompson',
      avatar: '/images/avatars/emma.jpg',
      rating: 4,
      comment: 'Great tour with beautiful locations. The itinerary was well-planned and we saw so much in a short time.',
      date: '2024-01-08',
      country: 'Australia'
    }
  ];

  const certifications = [
    {
      name: 'Sri Lanka Tourism Board',
      description: 'Licensed Tour Operator',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      name: 'Safe Travel Certified',
      description: 'COVID-19 Safety Protocols',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      name: 'Eco Tourism Certified',
      description: 'Sustainable Travel Partner',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    // Simulate recent booking activity
    const mockBookings = [
      { name: 'David K.', country: 'Germany', timeAgo: '2 hours ago' },
      { name: 'Lisa M.', country: 'Canada', timeAgo: '5 hours ago' },
      { name: 'Ahmed R.', country: 'UAE', timeAgo: '1 day ago' },
    ];
    setRecentBookings(mockBookings);
  }, []);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div className="space-y-8">
      {/* Rating Overview */}
      <div className="card-modern p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Guest Reviews</h3>
          <div className="flex items-center gap-2">
            {renderStars(Math.round(averageRating))}
            <span className="font-semibold text-lg">{averageRating.toFixed(1)}</span>
            <span className="text-gray-500">({reviews.length} reviews)</span>
          </div>
        </div>

        {/* Rating Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Rating Bars */}
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = reviews.filter(review => review.rating === rating).length;
              const percentage = (count / reviews.length) * 100;
              
              return (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: rating * 0.1 }}
                      className="bg-yellow-400 h-2 rounded-full"
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              );
            })}
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">98%</div>
              <div className="text-sm text-gray-600">Would Recommend</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">4.9</div>
              <div className="text-sm text-gray-600">Service Quality</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">4.8</div>
              <div className="text-sm text-gray-600">Value for Money</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">4.9</div>
              <div className="text-sm text-gray-600">Organization</div>
            </div>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="space-y-4">
          {reviews.slice(0, 2).map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border-l-4 border-primary/20 pl-4 py-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center text-white font-semibold">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{review.name}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-sm text-gray-600">{review.country}</span>
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    {new Date(review.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          <button className="text-primary hover:text-primary-hover font-medium text-sm">
            View all {reviews.length} reviews →
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card-modern p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Recent Booking Activity
        </h3>
        
        <div className="space-y-3">
          {recentBookings.map((booking, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium">
                  {booking.name.split(' ')[0][0]}
                </div>
                <div>
                  <span className="font-medium text-gray-900">{booking.name}</span>
                  <span className="text-gray-500"> from {booking.country}</span>
                </div>
              </div>
              <span className="text-sm text-gray-600">{booking.timeAgo}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total bookings this month:</span>
            <span className="font-semibold text-gray-900">47 travelers</span>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="card-modern p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Trust & Safety</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200"
            >
              <div className="text-green-600">{cert.icon}</div>
              <div>
                <div className="font-medium text-gray-900 text-sm">{cert.name}</div>
                <div className="text-xs text-gray-600">{cert.description}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="text-blue-600 mt-0.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-sm mb-1">Our Promise</h4>
              <p className="text-blue-800 text-sm leading-relaxed">
                Free cancellation up to 24 hours before your tour. Professional English-speaking guides. 
                Small group sizes (max 15 people) for a personalized experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourTrustSignals;
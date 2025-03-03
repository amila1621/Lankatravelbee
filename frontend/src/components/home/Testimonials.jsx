import React, { useState, useEffect, useRef } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialRef = useRef(null);
  
  const testimonials = [
    {
      id: 1,
      name: 'James Wilson',
      country: 'United Kingdom',
      image: '/src/assets/images/testimonial-1.jpg',
      rating: 5,
      text: 'Our 8-day tour of Sri Lanka was nothing short of amazing. Our guide was knowledgeable and friendly, and the itinerary perfectly balanced culture, wildlife, and relaxation. The accommodations exceeded our expectations!'
    },
    {
      id: 2,
      name: 'Sophia Chen',
      country: 'Singapore',
      image: '/src/assets/images/testimonial-2.jpg',
      rating: 5,
      text: 'The honeymoon package we booked was perfect in every way. The hotels were luxurious, the private transfers were always on time, and the special experiences arranged for us made our trip truly memorable. Highly recommend Lanka Travel Bee!'
    },
    {
      id: 3,
      name: 'Michael & Laura Johnson',
      country: 'Australia',
      image: '/src/assets/images/testimonial-3.jpg',
      rating: 5,
      text: 'We traveled with our two children (ages 8 and 11) on the family adventure tour. The activities were perfect for all ages, and our driver was extremely patient and accommodating. The kids especially loved the elephant sanctuary and the wildlife safari.'
    },
    {
      id: 4,
      name: 'Thomas Mueller',
      country: 'Germany',
      image: '/src/assets/images/testimonial-4.jpg',
      rating: 4,
      text: 'I rented a car with driver for my photography tour, and it was the best decision. My driver knew all the best spots for photos and was very flexible with my schedule. The vehicle was comfortable and always clean.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from guests who have experienced our tours and services
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div 
              ref={testimonialRef}
              className="overflow-hidden"
            >
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div 
                    key={testimonial.id} 
                    className="min-w-full px-4"
                  >
                    <div className="bg-white rounded-lg shadow-lg p-8 md:p-10">
                      <div className="flex flex-col md:flex-row md:items-center mb-6">
                        <div className="mb-4 md:mb-0 md:mr-6">
                          <div className="w-16 h-16 rounded-full overflow-hidden">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
                          <p className="text-gray-600">{testimonial.country}</p>
                          <div className="flex mt-1">
                            {[...Array(5)].map((_, i) => (
                              <svg 
                                key={i} 
                                className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                                fill="currentColor" 
                                viewBox="0 0 20 20" 
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <blockquote className="text-gray-700 italic">"{testimonial.text}"</blockquote>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation arrows */}
            <button 
              onClick={() => goToSlide((currentIndex - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-6 bg-white rounded-full p-2 shadow-lg text-blue-600 hover:text-blue-800 focus:outline-none"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => goToSlide((currentIndex + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-6 bg-white rounded-full p-2 shadow-lg text-blue-600 hover:text-blue-800 focus:outline-none"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
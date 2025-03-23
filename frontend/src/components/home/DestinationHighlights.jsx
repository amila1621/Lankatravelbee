import React from 'react';
import { Link } from 'react-router-dom';

const DestinationHighlights = () => {
  const destinations = [
    {
      id: 1,
      name: 'Sigiriya',
      image: '/static/images/destination-sigiriya.jpg',  // Updated path
      description: 'Ancient rock fortress with spectacular views',
      linkTo: '/filtered-tours?destination=sigiriya'
    },
    {
      id: 2,
      name: 'Kandy',
      image: '/src/assets/images/destination-kandy.jpg',
      description: 'Cultural capital with the sacred Temple of the Tooth',
      linkTo: '/filtered-tours?destination=kandy'
    },
    {
      id: 3,
      name: 'Yala National Park',
      image: '/src/assets/images/destination-yala.jpg',
      description: 'Safari adventures with leopards and elephants',
      linkTo: '/filtered-tours?destination=yala'
    },
    {
      id: 4,
      name: 'Ella',
      image: '/src/assets/images/destination-ella.jpg',
      description: 'Scenic hiking trails and tea plantations',
      linkTo: '/filtered-tours?destination=ella'
    },
    {
      id: 5,
      name: 'Mirissa',
      image: '/src/assets/images/destination-mirissa.jpg',
      description: 'Stunning beaches and whale watching',
      linkTo: '/filtered-tours?destination=mirissa'
    },
    {
      id: 6,
      name: 'Anuradhapura',
      image: '/src/assets/images/destination-anuradhapura.jpg',
      description: 'Ancient city with sacred Buddhist sites',
      linkTo: '/filtered-tours?destination=anuradhapura'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Discover Sri Lanka's Stunning Destinations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From ancient cultural sites to pristine beaches and wildlife reserves, 
            Sri Lanka offers a diverse range of experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <Link 
              key={destination.id} 
              to={destination.linkTo}
              className="group block relative overflow-hidden rounded-lg shadow-lg aspect-[4/3]"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-transform duration-300 group-hover:translate-y-0">
                <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                <p className="text-white/90 mb-3 transform translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {destination.description}
                </p>
                <span className="inline-block mt-2 text-sm font-medium border-b-2 border-transparent transition-colors duration-300 group-hover:border-white">
                  Explore Tours
                  <svg className="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            to="/filtered-tours"  // Fixed link to available route
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            Explore All Destinations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DestinationHighlights;
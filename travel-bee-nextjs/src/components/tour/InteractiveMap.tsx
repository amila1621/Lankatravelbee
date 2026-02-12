'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MapLocation {
  id: string;
  name: string;
  description: string;
  coordinates: { lat: number; lng: number };
  day?: number;
  type: 'attraction' | 'accommodation' | 'transport' | 'activity';
  images?: string[];
}

interface InteractiveMapProps {
  locations: MapLocation[];
  tourTitle: string;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ locations, tourTitle }) => {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [activeDay, setActiveDay] = useState<number | null>(null);

  // Mock Sri Lanka locations for demo
  const mockLocations: MapLocation[] = [
    {
      id: '1',
      name: 'Colombo',
      description: 'Capital city with colonial architecture and modern shopping districts',
      coordinates: { lat: 6.9271, lng: 79.8612 },
      day: 1,
      type: 'attraction',
      images: ['/images/colombo.jpg']
    },
    {
      id: '2',
      name: 'Sigiriya Rock Fortress',
      description: 'Ancient rock fortress and UNESCO World Heritage Site',
      coordinates: { lat: 7.9569, lng: 80.7603 },
      day: 2,
      type: 'attraction',
      images: ['/images/sigiriya.jpg']
    },
    {
      id: '3',
      name: 'Kandy',
      description: 'Sacred city and cultural capital with the Temple of the Tooth',
      coordinates: { lat: 7.2906, lng: 80.6337 },
      day: 3,
      type: 'attraction',
      images: ['/images/kandy.jpg']
    },
    {
      id: '4',
      name: 'Galle Fort',
      description: 'Dutch colonial fort on the southern coast',
      coordinates: { lat: 6.0329, lng: 80.2168 },
      day: 4,
      type: 'attraction',
      images: ['/images/galle.jpg']
    },
    {
      id: '5',
      name: 'Ella',
      description: 'Hill station with stunning views and Nine Arches Bridge',
      coordinates: { lat: 6.8667, lng: 81.0500 },
      day: 5,
      type: 'attraction',
      images: ['/images/ella.jpg']
    }
  ];

  const displayLocations = locations.length > 0 ? locations : mockLocations;
  const maxDay = Math.max(...displayLocations.filter(loc => loc.day).map(loc => loc.day!));

  const getLocationTypeIcon = (type: string) => {
    switch (type) {
      case 'attraction':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
      case 'accommodation':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      case 'transport':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2v0a2 2 0 01-2-2v0a2 2 0 01-2-2H8z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        );
    }
  };

  const filteredLocations = activeDay 
    ? displayLocations.filter(loc => loc.day === activeDay)
    : displayLocations;

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setIsMapLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="card-modern p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Tour Route & Locations</h3>
        <div className="text-sm text-gray-600">
          {displayLocations.length} locations
        </div>
      </div>

      {/* Day Filter */}
      {maxDay > 0 && (
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveDay(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors focus-visible-ring ${
              activeDay === null
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Days
          </button>
          {Array.from({ length: maxDay }, (_, i) => i + 1).map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors focus-visible-ring ${
                activeDay === day
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Day {day}
            </button>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Map Container */}
        <div className="relative">
          <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden relative">
            {!isMapLoaded ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-gray-600">Loading interactive map...</p>
                </div>
              </div>
            ) : (
              <>
                {/* Mock Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-green-400 to-green-600">
                  {/* Sri Lanka Shape Outline */}
                  <svg 
                    className="absolute inset-0 w-full h-full" 
                    viewBox="0 0 400 600" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M200 50 Q180 80 190 120 Q200 150 180 180 Q160 220 170 260 Q180 300 160 340 Q140 380 150 420 Q160 460 140 500 Q130 540 150 580 L200 580 Q220 540 210 500 Q200 460 220 420 Q240 380 230 340 Q220 300 240 260 Q260 220 250 180 Q240 150 250 120 Q260 80 240 50 Z"
                      fill="rgba(34, 197, 94, 0.3)"
                      stroke="rgba(34, 197, 94, 0.6)"
                      strokeWidth="2"
                    />
                  </svg>

                  {/* Location Markers */}
                  {filteredLocations.map((location, index) => (
                    <motion.button
                      key={location.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedLocation(location)}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                      style={{
                        left: `${((location.coordinates.lng - 79.5) / 2) * 100 + 50}%`,
                        top: `${(1 - (location.coordinates.lat - 5.9) / 2) * 100}%`,
                      }}
                    >
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg
                        ${selectedLocation?.id === location.id 
                          ? 'bg-red-500 ring-4 ring-red-200' 
                          : 'bg-primary hover:bg-primary-hover'
                        }
                      `}>
                        {location.day || index + 1}
                      </div>
                      
                      {/* Marker Label */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                        {location.name}
                      </div>
                    </motion.button>
                  ))}

                  {/* Route Line */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#5b8e2d', stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: '#7ba23f', stopOpacity: 0.8 }} />
                      </linearGradient>
                    </defs>
                    <path
                      d={`M ${displayLocations.map((loc, i) => 
                        `${((loc.coordinates.lng - 79.5) / 2) * 400 + 200},${(1 - (loc.coordinates.lat - 5.9) / 2) * 600}`
                      ).join(' L ')}`}
                      stroke="url(#routeGradient)"
                      strokeWidth="3"
                      strokeDasharray="5,5"
                      fill="none"
                      className="animate-pulse"
                    />
                  </svg>
                </div>

                {/* Map Controls */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-lg shadow-md flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-lg shadow-md flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg p-2 text-xs">
                  <div className="font-medium text-gray-900 mb-1">Legend</div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-gray-600">Tour Stop</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Locations List */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <AnimatePresence mode="wait">
            {filteredLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedLocation(location)}
                className={`
                  cursor-pointer p-4 rounded-lg border transition-all duration-200 hover-lift
                  ${selectedLocation?.id === location.id
                    ? 'border-primary bg-primary/5 shadow-elevation-2'
                    : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
                  }
                `}
              >
                <div className="flex items-start gap-3">
                  <div className={`
                    flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white
                    ${selectedLocation?.id === location.id ? 'bg-primary' : 'bg-gray-400'}
                  `}>
                    {location.day || index + 1}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{location.name}</h4>
                      <div className={`
                        text-gray-400
                        ${selectedLocation?.id === location.id ? 'text-primary' : ''}
                      `}>
                        {getLocationTypeIcon(location.type)}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {location.description}
                    </p>
                    
                    {location.day && (
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>Day {location.day}</span>
                        <span className="capitalize">{location.type}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {selectedLocation?.id === location.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gray-200 overflow-hidden"
                    >
                      <div className="text-sm text-gray-700">
                        <strong>Coordinates:</strong> {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
                      </div>
                      <div className="mt-2">
                        <button className="text-primary hover:text-primary-hover text-sm font-medium">
                          View on larger map →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tour Summary */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start gap-3">
          <div className="text-blue-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Tour Coverage</h4>
            <p className="text-blue-800 text-sm">
              This {maxDay || filteredLocations.length}-day tour covers {displayLocations.length} amazing locations across Sri Lanka, 
              from cultural sites to natural wonders. Total distance approximately 800km with comfortable transportation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
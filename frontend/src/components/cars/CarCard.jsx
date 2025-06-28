import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Info, Users, Fuel, Car, ArrowRight, Clock, CheckCircle2, AirVent } from 'lucide-react';
import CarFeatures from './CarFeatures';

const CarCard = ({ 
  title, 
  subtitle, 
  imageUrl, 
  linkUrl, 
  details,
  seats,
  transmission,
  features,
  price_per_day,
  isShowcase = false
}) => {
  // Show limited time offer for 'Car' category vehicles
  const showLimitedTimeOffer = subtitle === 'Van';
  
  // Show free 100km message for 'Van' category vehicles
  const showFreeKmOffer = subtitle === 'Car';
  
  // Get the first available feature for showcase view
  const getDisplayFeature = (features) => {
    if (!features || Object.keys(features).length === 0) {
      return { icon: <Fuel className="h-4 w-4 mr-1" />, text: transmission || 'Automatic' };
    }
    
    // Priority order for feature display
    const priorityFeatures = ['ac', 'bluetooth', 'luggage_space', 'player', 'usb'];
    
    for (const feature of priorityFeatures) {
      if (features[feature]) {
        switch (feature) {
          case 'ac':
            return { icon: <AirVent className="h-4 w-4 mr-1" />, text: 'Air Conditioned' };
          case 'bluetooth':
            return { icon: <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 7l10 10-5 5V2l5 5L7 17" /></svg>, text: 'Bluetooth' };
          case 'luggage_space':
            return { icon: <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8h12v12H6zM8 8V5a2 2 0 012-2h4a2 2 0 012 2v3" /></svg>, text: 'Luggage Space' };
          case 'player':
            return { icon: <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12a7 7 0 11-14 0 7 7 0 0114 0z"/><path d="M10 8l6 4-6 4V8z"/></svg>, text: 'Music Player' };
          case 'usb':
            return { icon: <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 17.5V10m0 0V6.5a2 2 0 10-4 0v7a4 4 0 108 0v-3a6 6 0 10-12 0v9.5" /></svg>, text: 'USB' };
          default:
            return { icon: <Fuel className="h-4 w-4 mr-1" />, text: transmission || 'Automatic' };
        }
      }
    }
    
    // Fallback to transmission if no priority features are available
    return { icon: <Fuel className="h-4 w-4 mr-1" />, text: transmission || 'Automatic' };
  };
  
  const featureToDisplay = getDisplayFeature(features);
  
  return (
    <motion.div
      whileHover={isShowcase ? { y: -8, transition: { duration: 0.2 } } : {}}
      whileTap={{ scale: 0.98 }}
      className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${isShowcase ? 'mx-2' : 'ml-5'}`}
      style={{
        width: window.innerWidth < 640 && !isShowcase ? '280px' : 'auto',
        flexShrink: window.innerWidth < 640 && !isShowcase ? 0 : 1,
        marginRight: window.innerWidth < 640 && !isShowcase ? '10px' : '0'
      }}
    >
      {/* Car Image with Hover Effect */}
      <div className="relative overflow-hidden">
        <div 
          className="h-48 w-full bg-cover bg-center transform transition-transform duration-500 hover:scale-110"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />

        {/* Category Label - Show only for showcase */}
        {isShowcase && subtitle && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-3 py-1 rounded-full shadow-sm font-medium z-10">
            {subtitle}
          </div>
        )}
        
       

        {/* Limited Time Offer Badge - Show only for Car category */}
        {showLimitedTimeOffer && (
          <div className="absolute -right-8 top-6 rotate-45 bg-orange-500 text-white py-1 px-10 text-xs font-bold shadow-md z-10">
            LIMITED OFFER
          </div>
        )}

        {/* Free 100km Badge - Show only for Van category */}
        {showFreeKmOffer && (
          <div className="absolute top-3 left-3 bg-orange-600/90 text-white py-1 px-3 text-xs font-bold shadow-md z-10 rounded-full">
            *FREE Offer
          </div>
        )}
      </div>

      <div className={`p-4 ${isShowcase ? 'p-5' : 'p-4'}`}>
        {/* Title and Price in one row */}
        <div className="flex justify-between items-center mb-3">
          <h3 className={`font-bold text-gray-800 ${isShowcase ? 'text-xl line-clamp-1' : 'text-lg'}`}>
            {title}
          </h3>
          {isShowcase && (
            <div className="bg-lime-600/90 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full shadow-sm font-semibold">
              ${price_per_day}/day
            </div>
          )}
        </div>

        {/* Show limited offer message or free 100km message */}
        {showLimitedTimeOffer && !isShowcase && (
          <div className="flex items-center text-orange-500 font-medium text-sm mb-2">
            <Clock className="w-4 h-4 mr-1" />
            <span>Limited time offer</span>
          </div>
        )}

        {showFreeKmOffer && !isShowcase && (
          <div className="flex items-center text-purple-600 font-medium text-sm mb-2">
            <CheckCircle2 className="w-4 h-4 mr-1" />
            <span>*Free Offer</span>
          </div>
        )}

        {/* Conditional Price Display - Only show in normal mode, not showcase */}
        {!isShowcase && (
          <div className="mb-3">
            <span className="text-2xl font-bold text-lime-600">${price_per_day}</span>
            <span className="text-gray-500 ml-1">/day</span>
          </div>
        )}

        {/* Features Section */}
        <div className="mb-4">
          {/* Always show seats */}
          <div className="flex items-center text-gray-600 mb-2">
            <Users className="h-4 w-4 mr-1" />
            <span className="text-sm">{seats} Seats</span>
          </div>
          
            {/* Show feature icons for both showcase and normal views */}
            <CarFeatures 
            features={features} 
            showLabels={!isShowcase} 
            compact={isShowcase}
            className={isShowcase ? "justify-start" : ""}
            />
          </div>

          {/* Action Buttons */}
          {isShowcase ? (
            <div className="flex items-left space-x-2">
           
            <Link 
              to={`/request-quote?vehicle=${linkUrl.split('/').pop()}`}
              className="flex-1 text-center bg-lime-600 hover:bg-lime-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Book Now
            </Link>
            </div>
          ) : (
            <div className="flex item-left justify-between space-x-2">
           
            <button 
              className="flex-1 bg-lime-600 text-white py-2 rounded-lg font-medium hover:bg-lime-700 transition-colors"
              onClick={() => window.location.href = `/request-quote?vehicle=${linkUrl.split('/').pop()}`}
            >
              Book Now
            </button>
            </div>
          )}

          {/* Additional promo info for Free 100km offer */}
        {showFreeKmOffer && (
          <div className="mt-3 text-xs text-gray-500 italic border-t border-gray-200 pt-2">
            *Free offer only valid for package customers (3+ days)
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CarCard;
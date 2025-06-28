import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/common/Button';
import { getImageUrl } from '@/utils/tourHelpers';
import { 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  CheckCircle, 
  XCircle, 
  Info,
  Star,
  Camera,
  MessageSquare 
} from 'lucide-react';
import SpecialExcursionService from '@/services/specialExcursion';

const SpecialExcursionDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [excursion, setExcursion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchExcursion = async () => {
      try {
        setLoading(true);
        const data = await SpecialExcursionService.getSpecialExcursionBySlug(slug);
        setExcursion(data);
      } catch (err) {
        console.error('Error fetching special excursion:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchExcursion();
    }
  }, [slug]);

  const handleQuoteRequest = () => {
    navigate(`/request-quote?service=special-excursion&excursion=${excursion?.slug}&name=${encodeURIComponent(excursion?.title || '')}`);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading special excursion details...</p>
        </div>
      </div>
    );
  }

  if (error || !excursion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-4">
            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Special Excursion Not Found</h2>
            <p className="text-gray-600 mb-6">
              {error || "The special excursion you're looking for doesn't exist or has been removed."}
            </p>
            <Button 
              onClick={() => navigate('/special-tours')}
              variant="primary"
            >
              Back to Special Tours
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'itinerary', label: 'Detailed Itinerary', icon: Calendar },
    { id: 'inclusions', label: 'What\'s Included', icon: CheckCircle },
    { id: 'additional', label: 'Additional Info', icon: MessageSquare }
  ];

  return (
    <>
      <Helmet>
        <title>{excursion.title} - Lanka Travel Bee</title>
        <meta name="description" content={excursion.subtitle || excursion.description?.substring(0, 160) || `Experience ${excursion.title} with Lanka Travel Bee. Book your special excursion in Sri Lanka today.`} />
        <meta name="keywords" content={`${excursion.title}, special excursion Sri Lanka, ${excursion.location}, Lanka Travel Bee, ${excursion.duration}, cruise excursion`} />
        <meta property="og:title" content={`${excursion.title} - Lanka Travel Bee`} />
        <meta property="og:description" content={excursion.subtitle || excursion.description?.substring(0, 160)} />
        {excursion.image && (
          <meta property="og:image" content={getImageUrl(excursion.image)} />
        )}
        <meta property="og:type" content="product" />
        <meta property="og:url" content={window.location.href} />
      </Helmet>

      {/* Breadcrumb Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {excursion.image ? (
            <img 
              src={getImageUrl(excursion.image)}
              alt={excursion.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = '/images/default_tour_image.jpg';
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
        </div>
        
        <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl text-white"
          >
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              SPECIAL EXCURSION
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              {excursion.title}
            </h1>
            {excursion.subtitle && (
              <p className="text-xl md:text-2xl opacity-90 mb-6 leading-relaxed">
                {excursion.subtitle}
              </p>
            )}
            
            {/* Quick Info Bar */}
            <div className="flex flex-wrap gap-6 text-sm mb-8">
              {excursion.duration && excursion.duration.trim() && (
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Clock className="h-4 w-4" />
                  <span>{excursion.duration}</span>
                </div>
              )}
              {excursion.location && excursion.location.trim() && (
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <MapPin className="h-4 w-4" />
                  <span>{excursion.location}</span>
                </div>
              )}
              {excursion.max_participants && excursion.max_participants > 0 && (
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Users className="h-4 w-4" />
                  <span>Max {excursion.max_participants} guests</span>
                </div>
              )}
              {excursion.price && excursion.price > 0 && (
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Star className="h-4 w-4" />
                  <span>From ${excursion.price}</span>
                </div>
              )}
              {/* Always show special excursion badge */}
              <div className="flex items-center gap-2 bg-amber-500/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Camera className="h-4 w-4" />
                <span>Cruise Stop Experience</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={handleQuoteRequest}
                variant="primary"
                className="bg-blue-500 hover:bg-blue-600 px-8 py-3 text-lg"
              >
                Request Quote
              </Button>
              <Button 
                onClick={() => {
                  const overviewSection = document.getElementById('overview');
                  if (overviewSection) {
                    overviewSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                variant="outline"
                className="border-white/70 hover:bg-white/10 px-8 py-3 text-lg"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white" id="overview">
        <div className="container mx-auto px-6 py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto"
          >
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                      activeTab === tab.id
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-[400px]"
            >
              {activeTab === 'overview' && (
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Experience</h2>
                    {excursion.description && excursion.description.trim() ? (
                      <div 
                        className="prose prose-lg max-w-none text-gray-700 leading-relaxed description-content"
                        dangerouslySetInnerHTML={{ 
                          __html: excursion.description
                            .replace(/\r\n\r\n/g, '</p><p>')
                            .replace(/\r\n/g, '<br>')
                            .replace(/^(.*)$/gm, '<p>$1</p>')
                            .replace(/<p><\/p>/g, '')
                            .replace(/<p>(<br>)+/g, '<p>')
                            .replace(/(<br>)+<\/p>/g, '</p>')
                        }}
                      />
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-8 text-center">
                        <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Experience description will be provided upon inquiry.</p>
                      </div>
                    )}
                    <style jsx>{`
                      .description-content p {
                        margin-bottom: 1rem;
                      }
                      .description-content p:last-child {
                        margin-bottom: 0;
                      }
                    `}</style>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl h-fit">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Details</h3>
                    <div className="space-y-3">
                      {excursion.duration && excursion.duration.trim() && (
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Duration: {excursion.duration}</span>
                        </div>
                      )}
                      {excursion.location && excursion.location.trim() && (
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Location: {excursion.location}</span>
                        </div>
                      )}
                      {excursion.meeting_point && excursion.meeting_point.trim() && (
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Meeting Point: {excursion.meeting_point}</span>
                        </div>
                      )}
                      {excursion.max_participants && excursion.max_participants > 0 && (
                        <div className="flex items-center gap-3">
                          <Users className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Max Participants: {excursion.max_participants}</span>
                        </div>
                      )}
                      {excursion.price && excursion.price > 0 && (
                        <div className="flex items-center gap-3">
                          <Star className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Starting from: ${excursion.price}</span>
                        </div>
                      )}
                      {/* Always show experience type */}
                      <div className="flex items-center gap-3">
                        <Camera className="h-5 w-5 text-blue-600" />
                        <span className="text-gray-700">Type: Cruise Stop Experience</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <Button 
                        onClick={handleQuoteRequest}
                        variant="primary"
                        className="w-full justify-center"
                      >
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'itinerary' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Detailed Itinerary</h2>
                  {excursion.itinerary && excursion.itinerary.trim() ? (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                      <div 
                        className="prose prose-lg max-w-none text-gray-700 itinerary-content"
                        dangerouslySetInnerHTML={{ 
                          __html: excursion.itinerary
                            .replace(/\r\n\r\n/g, '</p><p>')
                            .replace(/\r\n/g, '<br>')
                            .replace(/^(.*)$/gm, '<p>$1</p>')
                            .replace(/<p><\/p>/g, '')
                            .replace(/<p>(<br>)+/g, '<p>')
                            .replace(/(<br>)+<\/p>/g, '</p>')
                        }}
                      />
                      <style jsx>{`
                        .itinerary-content p {
                          margin-bottom: 1rem;
                        }
                        .itinerary-content h1,
                        .itinerary-content h2,
                        .itinerary-content h3 {
                          color: #1f2937;
                          font-weight: bold;
                          margin-top: 2rem;
                          margin-bottom: 1rem;
                        }
                      `}</style>
                    </div>
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                      <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Detailed itinerary information will be provided upon booking.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'inclusions' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      What's Included
                    </h2>
                    {excursion.inclusions && excursion.inclusions.trim() ? (
                      <div className="bg-green-50 rounded-lg p-6">
                        <div 
                          className="prose max-w-none text-gray-700"
                          dangerouslySetInnerHTML={{ 
                            __html: excursion.inclusions
                              .replace(/\r\n/g, '<br>')
                              .replace(/^(.*)$/gm, '<p>$1</p>')
                              .replace(/<p><\/p>/g, '')
                          }}
                        />
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-6 text-center">
                        <CheckCircle className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Inclusion details will be provided upon inquiry.</p>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <XCircle className="h-6 w-6 text-red-600" />
                      What's Not Included
                    </h2>
                    {excursion.exclusions && excursion.exclusions.trim() ? (
                      <div className="bg-red-50 rounded-lg p-6">
                        <div 
                          className="prose max-w-none text-gray-700"
                          dangerouslySetInnerHTML={{ 
                            __html: excursion.exclusions
                              .replace(/\r\n/g, '<br>')
                              .replace(/^(.*)$/gm, '<p>$1</p>')
                              .replace(/<p><\/p>/g, '')
                          }}
                        />
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-6 text-center">
                        <XCircle className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Exclusion details will be provided upon inquiry.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'additional' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    {excursion.additional_info_title || 'Additional Information'}
                  </h2>
                  {excursion.additional_info && excursion.additional_info.trim() ? (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                      <div 
                        className="prose prose-lg max-w-none text-gray-700 additional-info-content"
                        dangerouslySetInnerHTML={{ 
                          __html: excursion.additional_info
                            .replace(/\r\n\r\n/g, '</p><p>')
                            .replace(/\r\n/g, '<br>')
                            .replace(/^(.*)$/gm, '<p>$1</p>')
                            .replace(/<p><\/p>/g, '')
                            .replace(/<p>(<br>)+/g, '<p>')
                            .replace(/(<br>)+<\/p>/g, '</p>')
                        }}
                      />
                      <style jsx>{`
                        .additional-info-content p {
                          margin-bottom: 1rem;
                        }
                        .additional-info-content p:last-child {
                          margin-bottom: 0;
                        }
                      `}</style>
                    </div>
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-8 text-center">
                      <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Additional information will be provided upon inquiry.</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Call to Action Section */}
      {(excursion.cta_title || excursion.cta_description) && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-6 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {excursion.cta_title || 'Ready for Your Adventure?'}
              </h2>
              <p className="text-xl opacity-90 mb-8">
                {excursion.cta_description || 'Contact us today to book this amazing experience.'}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  onClick={handleQuoteRequest}
                  variant="primary"
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg"
                >
                  Request Quote
                </Button>
                <Button 
                  to="/contact"
                  variant="outline"
                  className="border-white hover:bg-white/10 px-8 py-3 text-lg"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SpecialExcursionDetail;

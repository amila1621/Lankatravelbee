import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import Breadcrumb from "@/components/common/Breadcrumb";
import Button from "@/components/common/Button";
import { getImageUrl } from "@/utils/tourHelpers";
import {
  MapPin,
  Clock,
  Calendar,
  Star,
  Ship,
  Anchor,
  Users,
  Camera,
  ChevronRight,
} from "lucide-react";
import SpecialExcursionService from "@/services/specialExcursion";

const CourseExcursionPage = () => {
  const [excursions, setExcursions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExcursions = async () => {
      try {
        setLoading(true);
        const data = await SpecialExcursionService.getAllSpecialExcursions({
          per_page: 50,
        });
        setExcursions(data.items || []);
      } catch (err) {
        console.error("Error fetching special excursions:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchExcursions();
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>
          Lanka Travel Bee Excursions with  Shore Excursions - Lanka Travel Bee
        </title>
        <meta
          name="description"
          content="Transform your Cordelia Cruise into an extraordinary Sri Lankan adventure. Explore Galle's colonial charm, Jaffna's Tamil culture, and Trincomalee's historic wonders with Lanka Travel Bee."
        />
        <meta
          name="keywords"
          content=" Shore Excursions excursions, Sri Lanka shore excursions, Galle tours, Jaffna excursions, Trincomalee tours, Lanka Travel Bee, cruise excursions Sri Lanka"
        />
      </Helmet>

      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>

      {/* Main Hero Banner with Video Background */}
      <div className="relative overflow-hidden min-h-screen flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://www.youtube.com/embed/AG-Lu8gqIXE?autoplay=1&mute=1&loop=1&playlist=AG-Lu8gqIXE&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&start=0"
            title="Sri Lanka Tourism Video"
            className="w-full h-full object-cover scale-110"
            style={{ 
              border: 'none',
              minHeight: '100vh',
              minWidth: '100vw',
              pointerEvents: 'none'
            }}
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
          <div className="absolute inset-0 bg-gradient-to-r from-lime-700/50 to-lime-900/40"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 text-center text-white">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              variants={itemVariants} 
              className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg"
            >
              Step into Timeless Sri Lanka
            </motion.h1>
            <motion.p 
              variants={itemVariants} 
              className="text-xl md:text-2xl mb-8 opacity-90 drop-shadow-md"
            >
              Transform your Cordelia Cruise into an extraordinary journey through Sri Lanka's rich history, vibrant culture, and breathtaking natural beauty
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-6 text-sm mb-8 justify-center">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                <Anchor className="h-4 w-4" />
                <span>Shore Excursions</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                <Users className="h-4 w-4" />
                <span>Expert Guides</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                <Camera className="h-4 w-4" />
                <span>Unforgettable Experiences</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mb-8">
              <Button
                to="/request-quote?service=cordelia-excursions"
                variant="primary"
                className="bg-neutral-700 hover:bg-neutral-600 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Request Quote Now
              </Button>
              <Button
                onClick={() => {
                  const excursionsSection = document.getElementById("excursions");
                  if (excursionsSection) {
                    excursionsSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-lime-600 px-8 py-4 text-lg backdrop-blur-sm"
              >
                View Excursions
              </Button>
            </motion.div>

            {/* Video Credit */}
            <motion.div 
              variants={itemVariants}
              className="text-sm opacity-75 text-center"
            >
              <p>Video courtesy of <a href="https://www.srilanka.travel" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-100 transition-opacity">SriLanka.travel</a></p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </div>

      {/* Introduction Section */}
   

      {/* Available Excursions Section */}
      <div className="bg-gray-50 py-16" id="excursions">
        <div className="container mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Available Excursions
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Take your Cordelia cruise to new heights with our extraordinary
                excursions and get up, close, and personal with the attractive
                landscapes that make up a part of Sri Lanka and its unique
                communities.
              </p>
            </motion.div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lime-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading available excursions...</p>
              </div>
            ) : error ? (
              <motion.div variants={itemVariants} className="text-center py-12">
                <p className="text-gray-600 mb-6">
                  Unable to load excursions at the moment.
                </p>
                <Button
                  to="/request-quote?service=cordelia-excursions"
                  variant="primary"
                  className="bg-lime-600 hover:bg-lime-700"
                >
                  Contact Us for Availability
                </Button>
              </motion.div>
            ) : excursions.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {excursions.map((excursion, index) => (
                  <motion.div
                    key={excursion.id}
                    variants={itemVariants}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                  >
                    <Link to={`/special-excursion/${excursion.slug}`}>
                      <div className="relative h-48 overflow-hidden">
                        {excursion.image ? (
                          <img
                            src={getImageUrl(excursion.image)}
                            alt={excursion.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                              e.target.src = '/images/default_tour_image.jpg';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-lime-600 to-cyan-600 flex items-center justify-center">
                            <Ship className="h-12 w-12 text-white" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2">
                            {excursion.title}
                          </h3>
                          {excursion.subtitle && (
                            <p className="text-white/90 text-sm line-clamp-2">
                              {excursion.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                          {excursion.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{excursion.duration}</span>
                            </div>
                          )}
                          {excursion.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span className="truncate">
                                {excursion.location}
                              </span>
                            </div>
                          )}
                          {excursion.price && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4" />
                              <span>${excursion.price}</span>
                            </div>
                          )}
                        </div>

                        <Button
                          variant="primary"
                          className="w-full justify-center bg-lime-600 hover:bg-lime-700 group-hover:bg-lime-700"
                        >
                          <span>View Details</span>
                          <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div variants={itemVariants} className="text-center py-12">
                <Ship className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Excursions Coming Soon
                </h3>
                <p className="text-gray-600 mb-6">
                  We're preparing amazing shore excursions for your Cordelia
                  Cruise experience. Contact us for the latest availability and
                  custom arrangements.
                </p>
                <Button
                  to="/request-quote?service=cordelia-excursions"
                  variant="primary"
                  className="bg-lime-600 hover:bg-lime-700"
                >
                  Get Custom Quote
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Destinations Features Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Discover Sri Lanka's Treasures
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Explore the diverse wonders that await you at each port of call
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div variants={itemVariants} className="text-center">
                <div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-lime-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Galle's Colonial Charm
                </h3>
                <p className="text-gray-600">
                  Explore colonial nostalgia mingling with golden beaches in
                  this UNESCO World Heritage fortress city.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Jaffna's Tamil Culture
                </h3>
                <p className="text-gray-600">
                  Discover unique Tamil culture blending with resilient heritage
                  in Sri Lanka's northern jewel.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Anchor className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Trincomalee's Wonders
                </h3>
                <p className="text-gray-600">
                  Experience crystalline waters and historic fortresses in one
                  of the world's finest natural harbors.
                </p>
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              className="bg-gray-50 rounded-2xl p-8 text-center"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Why Choose Lanka Getaways?
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At Lanka Getaways, we don't just offer you tours; it is
                soul-stirring experiences that we give. From deploying ancient
                temple visits to bustling markets and wildlife safaris, each
                excursion combines comfort, discovery, and adventure you look
                forward to.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Premium Transportation
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Air-conditioned vehicles with experienced chauffeurs for
                      safety and comfort
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Expert Guides
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Insightful guides providing amazing service and local
                      knowledge
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Budget-Friendly
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Preferred budget tour operator with precision and care
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Complete Solutions
                    </h4>
                    <p className="text-gray-600 text-sm">
                      All travel solutions provided with hassle-free
                      coordination
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Call to Action Section */}
     
    </>
  );
};

export default CourseExcursionPage;

export const getCategory = (title) => {
  if (title && title.toLowerCase().includes('luxury')) return 'Luxury';
  if (title && title.toLowerCase().includes('value')) return 'Value';
  if (title && title.toLowerCase().includes('economy')) return 'Economy';
  if (title && title.toLowerCase().includes('family')) return 'Family';
  if (title && title.toLowerCase().includes('adventure')) return 'Adventure';
  if (title && title.toLowerCase().includes('honeymoon')) return 'Honeymoon';
  if (title && title.toLowerCase().includes('wildlife')) return 'Wildlife';
  if (title && title.toLowerCase().includes('heritage')) return 'Heritage';
  if (title && title.toLowerCase().includes('cultural')) return 'Cultural';
  return 'Tour';
};

export const getBadgeColor = (category) => {
  const colors = {
    'Luxury': 'bg-amber-500',
    'Value': 'bg-blue-500',
    'Economy': 'bg-lime-500',
    'Family': 'bg-purple-500',
    'Adventure': 'bg-red-500',
    'Honeymoon': 'bg-pink-500',
    'Wildlife': 'bg-green-600',
    'Heritage': 'bg-yellow-600',
    'Cultural': 'bg-indigo-500',
    'Tour': 'bg-lime-600'
  };
  return `${colors[category] || 'bg-lime-600'} text-white`;
};

export const getPriceLevel = (title) => {
  if (title && title.toLowerCase().includes('luxury')) return 3;
  if (title && title.toLowerCase().includes('value')) return 2;
  return 1;
};

export const getDuration = (title, defaultDuration) => {
  const durationMatch = title && title.match(/(\d+)\s*Nights?/i);
  return durationMatch ? `${durationMatch[1]} Nights` : defaultDuration;
};

export const getImageUrl = (image) => {
  if (!image) return '/images/default_tour_image.jpg';

  // If it's already a full URL, return it as is
  if (image.startsWith('http')) return image;

  // Hardcoded production URL — never use env vars for image URLs.
  // .env.local overrides .env.production during build, which would
  // inject localhost into production HTML (CORS/loopback errors).
  const PRODUCTION_URL = 'https://lankatravelbee.com';

  // If it already has the static/uploads path
  if (image.startsWith('/static/uploads/')) {
    return `${PRODUCTION_URL}${image}`;
  }

  // Otherwise prepend the production URL with uploads path
  return `${PRODUCTION_URL}/static/uploads/${image}`;
};

/**
 * Generates JSON-LD schema markup for a tour
 * @param {Object} tour - Tour data object
 * @param {string} baseUrl - Base URL of the website
 * @returns {string} JSON-LD schema markup
 */
// Prevents </script> from closing the script tag early when injected via dangerouslySetInnerHTML
const safeJsonLd = (obj: object): string =>
  JSON.stringify(obj).replace(/<\//g, '<\\/');

const getTouristType = (tour: { title?: string }): string[] => {
  const t = (tour.title || '').toLowerCase();
  const types: string[] = [];
  if (t.includes('luxury')) types.push('Luxury');
  if (t.includes('wildlife') || t.includes('safari') || t.includes('yala')) types.push('Wildlife');
  if (t.includes('honeymoon') || t.includes('romantic')) types.push('Honeymoon');
  if (t.includes('family')) types.push('Family');
  if (t.includes('adventure')) types.push('Adventure');
  if (t.includes('cultural') || t.includes('heritage') || t.includes('temple') || t.includes('ancient')) types.push('Cultural');
  if (t.includes('beach') || t.includes('coast') || t.includes('surf')) types.push('Sightseeing');
  return types.length ? types.slice(0, 3) : ['Sightseeing', 'Cultural'];
};

export const generateTourSchema = (tour, baseUrl = 'https://lankatravelbee.com') => {
  if (!tour) return '';
  
  // Format price display
  const priceDisplay = tour.price ? `$${tour.price}` : 'Request a free quote'; // Request a free quote if price is not set
  
  // Get image URL
  const imageUrl = getImageUrl(tour.image);
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": tour.title,
    "description": tour.description?.replace(/<\/?[^>]+(>|$)/g, "") || `${tour.title} - Sri Lanka tour package and Rent a car with Driver by Lanka Travel Bee`,
    "url": `${baseUrl}/tour/${tour.slug || tour.id}`,
    "image": imageUrl,
    "touristType": getTouristType(tour),
    ...(tour.price ? {
      "offers": {
        "@type": "Offer",
        "price": String(tour.price),
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "priceValidUntil": new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
      }
    } : {}),
    "provider": {
      "@type": "TravelAgency",
      "name": "Lanka Travel Bee",
      "url": baseUrl
    }
  };
  
  return safeJsonLd(schema);
};

/**
 * Generates JSON-LD FAQ schema markup
 * @param {Array} faqs - Array of FAQ objects with question and answer properties
 * @returns {string} JSON-LD schema markup
 */
export const generateFaqSchema = (faqs) => {
  if (!faqs || !faqs.length) return '';
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  
  return safeJsonLd(schema);
};

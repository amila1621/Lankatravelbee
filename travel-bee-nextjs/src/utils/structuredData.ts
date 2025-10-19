// Structured Data (JSON-LD) utilities for SEO optimization
// Following Google's guidelines for travel and tourism websites

export interface Organization {
  name: string;
  description: string;
  url: string;
  logo: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint: {
    telephone: string;
    email: string;
    contactType: string;
  };
  sameAs: string[];
}

export interface TourPackage {
  id: string;
  name: string;
  description: string;
  image: string;
  price: {
    amount: number;
    currency: string;
  };
  duration: string;
  location: string;
  provider: string;
  category: string;
  includes: string[];
}

export interface BlogPost {
  title: string;
  description: string;
  content: string;
  author: string;
  datePublished: string;
  dateModified: string;
  image: string;
  url: string;
  tags: string[];
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

// Organization Schema (for all pages)
export function generateOrganizationSchema(): string {
  const organization: Organization = {
    name: "Lanka Travel Bee",
    description: "Premier Sri Lanka tour operator offering personalized tour packages and reliable car rental services with professional drivers.",
    url: "https://lankatravelbee.com",
    logo: "https://lankatravelbee.com/assets/images/logo.png",
    address: {
      streetAddress: "123 Travel Street",
      addressLocality: "Colombo",
      addressRegion: "Western Province",
      postalCode: "00100",
      addressCountry: "Sri Lanka"
    },
    contactPoint: {
      telephone: "+94-11-234-5678",
      email: "info@lankatravelbee.com",
      contactType: "Customer Service"
    },
    sameAs: [
      "https://www.facebook.com/lankatravelbee",
      "https://www.instagram.com/lankatravelbee",
      "https://www.twitter.com/lankatravelbee",
      "https://www.youtube.com/lankatravelbee"
    ]
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    ...organization,
    "@id": `${organization.url}#organization`,
    foundingDate: "2020",
    numberOfEmployees: "10-50",
    areaServed: {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    serviceType: [
      "Tour Packages",
      "Car Rental with Driver",
      "Travel Planning",
      "Hotel Booking",
      "Transportation Services"
    ],
    priceRange: "$$"
  };

  return JSON.stringify(schema, null, 2);
}

// Website Schema (for homepage)
export function generateWebsiteSchema(): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://lankatravelbee.com#website",
    "url": "https://lankatravelbee.com",
    "name": "Lanka Travel Bee",
    "description": "Discover Sri Lanka with Lanka Travel Bee! Personalized tour packages and reliable car rental services.",
    "publisher": {
      "@id": "https://lankatravelbee.com#organization"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://lankatravelbee.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return JSON.stringify(schema, null, 2);
}

// Tour Package Schema
export function generateTourPackageSchema(tourPackage: TourPackage): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `https://lankatravelbee.com/tour/${tourPackage.id}#tour`,
    "name": tourPackage.name,
    "description": tourPackage.description,
    "image": tourPackage.image,
    "url": `https://lankatravelbee.com/tour/${tourPackage.id}`,
    "offers": {
      "@type": "Offer",
      "price": tourPackage.price.amount,
      "priceCurrency": tourPackage.price.currency,
      "availability": "https://schema.org/InStock",
      "validFrom": new Date().toISOString(),
      "seller": {
        "@id": "https://lankatravelbee.com#organization"
      }
    },
    "provider": {
      "@id": "https://lankatravelbee.com#organization"
    },
    "touristType": "International Tourists",
    "itinerary": {
      "@type": "TouristDestination",
      "name": tourPackage.location,
      "description": `Explore ${tourPackage.location} with our ${tourPackage.duration} tour package`
    },
    "duration": tourPackage.duration,
    "includesObject": tourPackage.includes.map(item => ({
      "@type": "Thing",
      "name": item
    })),
    "category": tourPackage.category,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return JSON.stringify(schema, null, 2);
}

// Blog Article Schema
export function generateArticleSchema(blogPost: BlogPost): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${blogPost.url}#article`,
    "headline": blogPost.title,
    "description": blogPost.description,
    "image": blogPost.image,
    "url": blogPost.url,
    "datePublished": blogPost.datePublished,
    "dateModified": blogPost.dateModified,
    "author": {
      "@type": "Person",
      "name": blogPost.author,
      "url": "https://lankatravelbee.com/about"
    },
    "publisher": {
      "@id": "https://lankatravelbee.com#organization"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": blogPost.url
    },
    "articleSection": "Travel",
    "keywords": blogPost.tags.join(", "),
    "wordCount": blogPost.content.split(' ').length,
    "inLanguage": "en-US"
  };

  return JSON.stringify(schema, null, 2);
}

// Breadcrumb Schema
export function generateBreadcrumbSchema(breadcrumbs: BreadcrumbItem[]): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return JSON.stringify(schema, null, 2);
}

// Local Business Schema
export function generateLocalBusinessSchema(): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://lankatravelbee.com#localbusiness",
    "name": "Lanka Travel Bee",
    "description": "Professional travel agency specializing in Sri Lankan tours and car rental services",
    "url": "https://lankatravelbee.com",
    "telephone": "+94-11-234-5678",
    "email": "info@lankatravelbee.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Travel Street",
      "addressLocality": "Colombo",
      "addressRegion": "Western Province",
      "postalCode": "00100",
      "addressCountry": "LK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "6.9271",
      "longitude": "79.8612"
    },
    "openingHours": [
      "Mo-Fr 09:00-18:00",
      "Sa 09:00-17:00"
    ],
    "paymentAccepted": "Cash, Credit Card, Bank Transfer",
    "currenciesAccepted": "LKR, USD, EUR",
    "serviceArea": {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Travel Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tour Packages",
            "description": "Customized Sri Lanka tour packages"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Car Rental with Driver",
            "description": "Reliable transportation services"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "156",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return JSON.stringify(schema, null, 2);
}

// FAQ Schema
export function generateFAQSchema(faqs: Array<{question: string; answer: string}>): string {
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

  return JSON.stringify(schema, null, 2);
}

// Car Rental Service Schema
export function generateCarRentalSchema(): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RentACarBusiness",
    "@id": "https://lankatravelbee.com/car-rentals#business",
    "name": "Lanka Travel Bee Car Rentals",
    "description": "Professional car rental services with experienced drivers in Sri Lanka",
    "url": "https://lankatravelbee.com/car-rentals",
    "parentOrganization": {
      "@id": "https://lankatravelbee.com#organization"
    },
    "serviceType": "Car Rental with Driver",
    "areaServed": {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Vehicle Fleet",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Car",
            "name": "Economy Cars",
            "description": "Comfortable economy vehicles for budget travelers"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Car",
            "name": "Luxury Vehicles",
            "description": "Premium vehicles for luxury travel experiences"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Car",
            "name": "Vans & Buses",
            "description": "Large vehicles for group travel"
          }
        }
      ]
    }
  };

  return JSON.stringify(schema, null, 2);
}

// Review Schema
export function generateReviewSchema(reviews: Array<{
  author: string;
  rating: number;
  review: string;
  date: string;
}>): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://lankatravelbee.com#organization",
    "review": reviews.map(review => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": review.author
      },
      "datePublished": review.date,
      "reviewBody": review.review,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating,
        "bestRating": 5,
        "worstRating": 1
      }
    }))
  };

  return JSON.stringify(schema, null, 2);
}

// Combined schema generator for different page types
export function generatePageSchema(pageType: string, data?: Record<string, unknown>): string {
  switch (pageType) {
    case 'homepage':
      return `[${generateOrganizationSchema()},${generateWebsiteSchema()},${generateLocalBusinessSchema()}]`;
    case 'tour':
      return `[${generateOrganizationSchema()},${generateTourPackageSchema(data)}]`;
    case 'blog':
      return `[${generateOrganizationSchema()},${generateArticleSchema(data)}]`;
    case 'car-rentals':
      return `[${generateOrganizationSchema()},${generateCarRentalSchema()}]`;
    case 'about':
      return `[${generateOrganizationSchema()},${generateLocalBusinessSchema()}]`;
    default:
      return generateOrganizationSchema();
  }
}
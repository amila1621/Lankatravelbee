#!/bin/bash

# Create a new Next.js project directory
mkdir -p travel-bee-nextjs
cd travel-bee-nextjs

# Create main Next.js app directory structure (App Router)
mkdir -p app
mkdir -p app/about
mkdir -p app/blog
mkdir -p app/blog/[slug]
mkdir -p app/car-rentals
mkdir -p app/contact
mkdir -p app/cordelia-cruises
mkdir -p app/filtered-tours
mkdir -p app/privacy-policy
mkdir -p app/rent-a-car
mkdir -p app/rent-a-car/[category]
mkdir -p app/request-quote
mkdir -p app/request-quote/thank-you
mkdir -p app/sitemap
mkdir -p app/special-tours
mkdir -p app/sri-lanka
mkdir -p app/terms-conditions
mkdir -p app/thank-you
mkdir -p app/tour
mkdir -p app/tour/[tourId]
mkdir -p app/tour-packages
mkdir -p app/tour-packages/economy
mkdir -p app/tour-packages/luxury
mkdir -p app/tour-packages/special
mkdir -p app/tour-packages/value
mkdir -p app/api

# Create page.js files for each route
touch app/page.js
touch app/about/page.js
touch app/blog/page.js
touch app/blog/[slug]/page.js
touch app/car-rentals/page.js
touch app/contact/page.js
touch app/cordelia-cruises/page.js
touch app/filtered-tours/page.js
touch app/privacy-policy/page.js
touch app/rent-a-car/page.js
touch app/rent-a-car/[category]/page.js
touch app/request-quote/page.js
touch app/request-quote/thank-you/page.js
touch app/sitemap/page.js
touch app/special-tours/page.js
touch app/sri-lanka/page.js
touch app/terms-conditions/page.js
touch app/thank-you/page.js
touch app/tour/page.js
touch app/tour/[tourId]/page.js
touch app/tour-packages/page.js
touch app/tour-packages/economy/page.js
touch app/tour-packages/luxury/page.js
touch app/tour-packages/special/page.js
touch app/tour-packages/value/page.js

# Create layout.js for app directory
touch app/layout.js
touch app/globals.css

# Create API route handlers
mkdir -p app/api/tours
mkdir -p app/api/cars
mkdir -p app/api/blog
mkdir -p app/api/quote
touch app/api/tours/route.js
touch app/api/tours/[id]/route.js
touch app/api/cars/route.js
touch app/api/cars/[id]/route.js
touch app/api/blog/route.js
touch app/api/blog/[slug]/route.js
touch app/api/quote/route.js

# Create components directory structure
mkdir -p components
mkdir -p components/blog
mkdir -p components/cars
mkdir -p components/common
mkdir -p components/forms
mkdir -p components/home
mkdir -p components/layout
mkdir -p components/tours

# Create blog components
touch components/blog/BlogCard.jsx
touch components/blog/BlogList.jsx

# Create car rental components
touch components/cars/CarCard.jsx
touch components/cars/CarFeatures.jsx
touch components/cars/CarFilters.jsx
touch components/cars/CarsList.jsx

# Create common components
touch components/common/Breadcrumb.jsx
touch components/common/Button.jsx
touch components/common/Card.jsx
touch components/common/ErrorDisplay.jsx
touch components/common/ErrorMessage.jsx
touch components/common/Input.jsx
touch components/common/Loader.jsx
touch components/common/Modal.jsx
touch components/common/NewsletterForm.jsx
touch components/common/Pagination.jsx
touch components/common/ScrollToTop.jsx
touch components/common/SearchBar.jsx

# Create form components
touch components/forms/QuoteRequestForm.jsx

# Create home page components
touch components/home/CarRentalShowcase.jsx
touch components/home/DestinationHighlights.jsx
touch components/home/FeaturedTours.jsx
touch components/home/Hero.jsx
touch components/home/RecentBlogs.jsx
touch components/home/SpecialEvent.jsx
touch components/home/Testimonials.jsx
touch components/home/TourCategories.jsx

# Create layout components
touch components/layout/Header.jsx
touch components/layout/Footer.jsx

# Create tour components
touch components/tours/TourCard.jsx
touch components/tours/TourFilters.jsx
touch components/tours/TourGallery.jsx
touch components/tours/TourItinerary.jsx
touch components/tours/ToursList.jsx
touch components/tours/index.js

# Create utilities and helpers
mkdir -p lib
mkdir -p lib/utils
mkdir -p lib/hooks
mkdir -p lib/services
mkdir -p lib/config

# Create utility files
touch lib/utils/formatters.js
touch lib/utils/helpers.js
touch lib/utils/tourHelpers.js
touch lib/utils/validators.js
touch lib/utils/gtm.js

# Create hooks
touch lib/hooks/useApi.js
touch lib/hooks/useForm.js
touch lib/hooks/usePagination.js

# Create services
touch lib/services/api.js
touch lib/services/auth.js
touch lib/services/blog.js
touch lib/services/car.js
touch lib/services/tour.js
touch lib/services/vehicle.js

# Create config
touch lib/config/constants.js

# Create public directory for static assets
mkdir -p public
mkdir -p public/images
mkdir -p public/images/cars
mkdir -p public/icons

# Create Next.js configuration files
touch next.config.js
touch postcss.config.js
touch tailwind.config.js
touch jsconfig.json
touch .env.local

# Create package.json with Next.js dependencies
cat > package.json << EOF
{
  "name": "travel-bee-nextjs",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "eslint": "^8.53.0",
    "eslint-config-next": "^14.0.0"
  }
}
EOF

# Create jsconfig.json for easier imports
cat > jsconfig.json << EOF
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/components/*": ["components/*"],
      "@/lib/*": ["lib/*"],
      "@/styles/*": ["styles/*"],
      "@/public/*": ["public/*"],
      "@/app/*": ["app/*"]
    }
  }
}
EOF

# Create a basic Next.js layout file
cat > app/layout.js << EOF
import './globals.css'

export const metadata = {
  title: 'Travel Bee - Sri Lanka Tours and Car Rentals',
  description: 'Discover Sri Lanka with Travel Bee - Tours, Car Rentals, and Travel Services',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
EOF

# Create globals.css with Tailwind directives
cat > app/globals.css << EOF
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-rgb: 255, 255, 255;
}

body {
  color: rgb(var(--foreground-rgb));
  background: rgb(var(--background-rgb));
}
EOF

# Create tailwind config
cat > tailwind.config.js << EOF
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Add your custom colors here
      },
    },
  },
  plugins: [],
}
EOF

# Create simple home page
cat > app/page.js << EOF
import Hero from '@/components/home/Hero'
import FeaturedTours from '@/components/home/FeaturedTours'
import TourCategories from '@/components/home/TourCategories'
import DestinationHighlights from '@/components/home/DestinationHighlights'
import CarRentalShowcase from '@/components/home/CarRentalShowcase'
import Testimonials from '@/components/home/Testimonials'
import RecentBlogs from '@/components/home/RecentBlogs'

export default function HomePage() {
  return (
    <div>
      <Hero />
      <TourCategories />
      <FeaturedTours />
      <DestinationHighlights />
      <CarRentalShowcase />
      <Testimonials />
      <RecentBlogs />
    </div>
  )
}
EOF

echo "Next.js project structure has been created successfully!"
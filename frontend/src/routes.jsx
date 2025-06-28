// src/routes.jsx
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/common/LoadingSpinner';

// Lazy loaded pages - Critical pages loaded immediately
import Home from './pages/home';
import MaintenancePage from './pages/maintenance';

// Lazy loaded pages - Split by feature
const CarRentals = lazy(() => import('./pages/rent-a-car'));
const TourPackages = lazy(() => import('./pages/tour-packages'));
const EconomyTours = lazy(() => import('./pages/tour-packages/economy'));
const ValueTours = lazy(() => import('./pages/tour-packages/value'));
const LuxuryTours = lazy(() => import('./pages/tour-packages/luxury'));
const SpecialTours = lazy(() => import('./pages/tour-packages/special'));
const TourDetail = lazy(() => import('./pages/tour/TourDetail'));
const FilteredTours = lazy(() => import('./pages/filtered-tours'));

// Special Tours
const SpecialToursIndex = lazy(() => import('./pages/special-tours'));
const SpecialExcursionDetail = lazy(() => import('./pages/special-tours/SpecialExcursionDetail'));
const WellnessProgramPage = lazy(() => import('./pages/special-tours/WellnessProgramPage'));
const PodiRidePage = lazy(() => import('./pages/special-tours/PodiRidePage'));
const FoodTourPage = lazy(() => import('./pages/special-tours/FoodTourPage'));
const CourseExcursionPage = lazy(() => import('./pages/special-tours/CourseExcursionPage'));

// Information pages
const About = lazy(() => import('./pages/about'));
const Contact = lazy(() => import('./pages/contact'));
const RequestQuote = lazy(() => import('./pages/request-quote'));
const ThankYou = lazy(() => import('./pages/thank-you'));
const CordeliaCruises = lazy(() => import('./pages/cordelia-cruises'));

// Blog
const BlogIndex = lazy(() => import('./pages/blog'));
const BlogPost = lazy(() => import('./pages/blog/PostDetail'));

// Legal pages
const TermsAndConditions = lazy(() => import('./pages/terms-conditions'));
const PrivacyPolicy = lazy(() => import('./pages/privacy-policy'));
const Sitemap = lazy(() => import('./pages/sitemap'));
const SriLanka = lazy(() => import('./pages/sri-lanka'));

// Wrapper component for lazy loaded routes
const LazyWrapper = ({ children }) => (
  <Suspense fallback={<LoadingSpinner message="Loading page..." />}>
    {children}
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      // Tour packages routes
      {
        path: "tour-packages",
        element: <LazyWrapper><TourPackages /></LazyWrapper>
      },
      {
        path: "tour-packages/economy",
        element: <LazyWrapper><EconomyTours /></LazyWrapper>
      },
      {
        path: "tour-packages/value",
        element: <LazyWrapper><ValueTours /></LazyWrapper>
      },
      {
        path: "tour-packages/luxury",
        element: <LazyWrapper><LuxuryTours /></LazyWrapper>
      },
      {
        path: "tour-packages/special",
        element: <LazyWrapper><SpecialTours /></LazyWrapper>
      },
      {
        path: "tour/:slug",
        element: <LazyWrapper><TourDetail /></LazyWrapper>
      },
      {
        path: "filtered-tours",
        element: <LazyWrapper><FilteredTours /></LazyWrapper>
      },
      // Special tours routes
      {
        path: "special-tours",
        element: <LazyWrapper><SpecialToursIndex /></LazyWrapper>
      },
      {
        path: "special-excursion/:slug",
        element: <LazyWrapper><SpecialExcursionDetail /></LazyWrapper>
      },
      {
        path: "special-tours/wellness",
        element: <LazyWrapper><WellnessProgramPage /></LazyWrapper>
      },
      {
        path: "special-tours/podi-ride",
        element: <LazyWrapper><PodiRidePage /></LazyWrapper>
      },
      {
        path: "special-tours/food-tour",
        element: <LazyWrapper><FoodTourPage /></LazyWrapper>
      },
      {
        path: "special-tours/course-excursion",
        element: <LazyWrapper><CourseExcursionPage /></LazyWrapper>
      },
      // Excursions landing page (alternative routes)
      {
        path: "excursions",
        element: <LazyWrapper><CourseExcursionPage /></LazyWrapper>
      },
      {
        path: "cordelia-excursions",
        element: <LazyWrapper><CourseExcursionPage /></LazyWrapper>
      },
      // Car rentals
      {
        path: "car-rentals",
        element: <LazyWrapper><CarRentals /></LazyWrapper>
      },
      // Blog routes
      {
        path: "blog",
        element: <LazyWrapper><BlogIndex /></LazyWrapper>
      },
      {
        path: "blog/:slug",
        element: <LazyWrapper><BlogPost /></LazyWrapper>
      },
      // Information pages
      {
        path: "about",
        element: <LazyWrapper><About /></LazyWrapper>
      },
      {
        path: "contact",
        element: <LazyWrapper><Contact /></LazyWrapper>
      },
      {
        path: "request-quote",
        element: <LazyWrapper><RequestQuote /></LazyWrapper>
      },
      {
        path: "thank-you",
        element: <LazyWrapper><ThankYou /></LazyWrapper>
      },
      {
        path: "cordelia-cruises",
        element: <LazyWrapper><CordeliaCruises /></LazyWrapper>
      },
      {
        path: "terms-and-conditions",
        element: <LazyWrapper><TermsAndConditions /></LazyWrapper>
      },
      {
        path: "privacy-policy",
        element: <LazyWrapper><PrivacyPolicy /></LazyWrapper>
      },
      {
        path: "sitemap",
        element: <LazyWrapper><Sitemap /></LazyWrapper>
      },
      {
        path: "sri-lanka",
        element: <LazyWrapper><SriLanka /></LazyWrapper>
      },
      // Maintenance page
      {
        path: "maintenance",
        element: <MaintenancePage />
      },
      // Tour routes
      {
        path: "tour",
        element: <LazyWrapper><TourPackages /></LazyWrapper>
      },
      {
        path: "tour/:slug",
        element: <LazyWrapper><TourDetail /></LazyWrapper>
      }
    ]
  }
]);

export default router;
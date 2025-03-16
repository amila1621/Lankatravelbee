// src/routes.jsx
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/home';
import CarRentals from './pages/car-rentals';
import TourPackages from './pages/tour-packages';
import EconomyTours from './pages/tour-packages/economy';
import ValueTours from './pages/tour-packages/value';
import LuxuryTours from './pages/tour-packages/luxury';
import SpecialTours from './pages/tour-packages/special';
import TourDetail from './pages/tour/TourDetail';
import About from './pages/about';
import Contact from './pages/contact';
import RequestQuote from './pages/request-quote';
import ThankYou from './pages/thank-you';
import CordeliaCruises from './pages/cordelia-cruises';
import BlogIndex from './pages/blog';
import BlogPost from './pages/blog/PostDetail';
import TermsAndConditions from './pages/terms-and-conditions';
import PrivacyPolicy from './pages/privacy-policy';
import Sitemap from './pages/sitemap';
import SriLanka from './pages/sri-lanka';
import FilteredTours from './pages/filtered-tours';
import SpecialToursPage from './pages/special-tours';
import Offline from './pages/offline';

// Import the new special tour pages
import WellnessProgramPage from './pages/special-tours/WellnessProgramPage';
import PodiRidePage from './pages/special-tours/PodiRidePage';
import FoodTourPage from './pages/special-tours/FoodTourPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'car-rentals', element: <CarRentals /> },
      { 
        path: 'tour-packages',
        element: <TourPackages />,
      },
      { path: 'tour-packages/economy', element: <EconomyTours /> },
      { path: 'tour-packages/value', element: <ValueTours /> },
      { path: 'tour-packages/luxury', element: <LuxuryTours /> },
      { path: 'tour-packages/special', element: <SpecialTours /> },
      { path: 'tour/:slug', element: <TourDetail /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'request-quote', element: <RequestQuote /> },
      { path: 'thank-you', element: <ThankYou /> },
      { path: 'cordelia-cruises', element: <CordeliaCruises /> },
      { path: 'blog', element: <BlogIndex /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'terms-and-conditions', element: <TermsAndConditions /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'sitemap', element: <Sitemap /> },
      { path: 'sri-lanka', element: <SriLanka /> },
      { path: 'filtered-tours', element: <FilteredTours /> },
      { path: 'special-tours', element: <SpecialToursPage /> },
      { path: 'offline.html', element: <Offline /> },
      
      // Add new routes for special tour pages
      { path: 'special-tours/wellness', element: <WellnessProgramPage /> },
      { path: 'special-tours/podi-ride', element: <PodiRidePage /> },
      { path: 'special-tours/food-tour', element: <FoodTourPage /> },
    ],
  },
]);

export default router;
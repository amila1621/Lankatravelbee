// src/routes.jsx
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/home';
import CarRentals from './pages/rent-a-car';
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
import TermsAndConditions from './pages/terms-conditions';
import PrivacyPolicy from './pages/privacy-policy';
import Sitemap from './pages/sitemap';
import SriLanka from './pages/sri-lanka';
import FilteredTours from './pages/filtered-tours';

// Special Tours
import SpecialToursIndex from './pages/special-tours';
import WellnessProgramPage from './pages/special-tours/WellnessProgramPage';
import PodiRidePage from './pages/special-tours/PodiRidePage';
import FoodTourPage from './pages/special-tours/FoodTourPage';

// Error and maintenance pages
import MaintenancePage from './pages/maintenance';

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
        element: <TourPackages />
      },
      {
        path: "tour-packages/economy",
        element: <EconomyTours />
      },
      {
        path: "tour-packages/value",
        element: <ValueTours />
      },
      {
        path: "tour-packages/luxury",
        element: <LuxuryTours />
      },
      {
        path: "tour-packages/special",
        element: <SpecialTours />
      },
      {
        path: "tour/:slug",
        element: <TourDetail />
      },
      {
        path: "filtered-tours",
        element: <FilteredTours />
      },
      // Special tours routes
      {
        path: "special-tours",
        element: <SpecialToursIndex />
      },
      {
        path: "special-tours/wellness",
        element: <WellnessProgramPage />
      },
      {
        path: "special-tours/podi-ride",
        element: <PodiRidePage />
      },
      {
        path: "special-tours/food-tour",
        element: <FoodTourPage />
      },
      // Car rentals
      {
        path: "car-rentals",
        element: <CarRentals />
      },
      // Blog routes
      {
        path: "blog",
        element: <BlogIndex />
      },
      {
        path: "blog/:slug",
        element: <BlogPost />
      },
      // Information pages
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "request-quote",
        element: <RequestQuote />
      },
      {
        path: "thank-you",
        element: <ThankYou />
      },
      {
        path: "cordelia-cruises",
        element: <CordeliaCruises />
      },
      {
        path: "terms-and-conditions",
        element: <TermsAndConditions />
      },
      {
        path: "privacy-policy",
        element: <PrivacyPolicy />
      },
      {
        path: "sitemap",
        element: <Sitemap />
      },
      {
        path: "sri-lanka",
        element: <SriLanka />
      },
      // Maintenance page
      {
        path: "maintenance",
        element: <MaintenancePage />
      },
      // Tour routes
      {
        path: "tour",
        element: <TourPackages />
      },
      {
        path: "tour/:slug",
        element: <TourDetail />
      }
    ]
  }
]);

export default router;
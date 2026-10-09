/**
 * Google Tag Manager utility functions
 */

// Initialize data layer array if it doesn't exist (only in browser)
if (typeof window !== 'undefined') {
  window.dataLayer = window.dataLayer || [];
}

/**
 * Push an event to the data layer
 * @param {string} event - The event name
 * @param {object} data - The event data
 */
export const pushEvent = (event, data = {}) => {
  if (typeof window === 'undefined' || !window.dataLayer) return;
  
  window.dataLayer.push({
    event,
    ...data
  });
  
  // Log in development for debugging
  if (process.env.NODE_ENV !== 'production') {
    console.log('GTM Event:', event, data);
  }
};

/**
 * Track page views
 * @param {string} path - The path of the page
 * @param {string} title - The title of the page
 */
export const trackPageView = (path, title) => {
  pushEvent('page_view', {
    page_path: path,
    page_title: title
  });
};

/**
 * Track form submissions
 * @param {string} formName - The name of the form
 * @param {string} formAction - The action of the form (e.g. 'submit', 'error')
 */
export const trackFormSubmission = (formName, formAction) => {
  pushEvent('form_submission', {
    form_name: formName,
    form_action: formAction
  });
};

/**
 * Track tour interactions
 * @param {string} tourId - The ID of the tour
 * @param {string} tourName - The name of the tour
 * @param {string} action - The action (e.g. 'view', 'book', 'quote')
 */
export const trackTourInteraction = (tourId, tourName, action) => {
  pushEvent('tour_interaction', {
    tour_id: tourId,
    tour_name: tourName,
    action: action
  });
};

/**
 * Track car rental interactions
 * @param {string} carId - The ID of the car
 * @param {string} carName - The name of the car
 * @param {string} action - The action (e.g. 'view', 'book', 'quote')
 */
export const trackCarRentalInteraction = (carId, carName, action) => {
  pushEvent('car_rental_interaction', {
    car_id: carId,
    car_name: carName,
    action: action
  });
};

export const trackCarCategoryView = (categorySlug: string, carCount: number) => {
  pushEvent('car_category_view', {
    category_slug: categorySlug,
    car_count: carCount
  });
};

export default {
  pushEvent,
  trackPageView,
  trackFormSubmission,
  trackTourInteraction,
  trackCarRentalInteraction
};

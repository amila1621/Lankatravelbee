/**
 * CSRF Token Utility
 * Handles CSRF token fetching, caching and fallback mechanisms
 */

let cachedToken = null;
let lastFetchTime = 0;
const TOKEN_REFRESH_INTERVAL = 30 * 60 * 1000; // 30 minutes

/**
 * Get CSRF token with caching and error handling
 */
export const getCSRFToken = async () => {
  const now = Date.now();
  
  // Use cached token if it's still fresh
  if (cachedToken && (now - lastFetchTime < TOKEN_REFRESH_INTERVAL)) {
    return cachedToken;
  }
  
  try {
    const response = await fetch('/api/csrf-token', {
      method: 'GET',
      credentials: 'include' // Important for cookies
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch CSRF token: ${response.status}`);
    }
    
    const data = await response.json();
    cachedToken = data.csrf_token;
    lastFetchTime = now;
    return cachedToken;
  } catch (error) {
    console.error('Error fetching CSRF token:', error);
    
    // If we have a cached token, use it as fallback even if expired
    if (cachedToken) {
      console.warn('Using expired CSRF token as fallback');
      return cachedToken;
    }
    
    // Last resort - generate a warning in the console that CSRF protection is compromised
    console.warn('No CSRF token available. Form submissions may fail or be insecure.');
    return null;
  }
};

/**
 * Add CSRF token to form data
 */
export const addCSRFToken = async (formData) => {
  const token = await getCSRFToken();
  if (token) {
    formData.append('csrf_token', token);
  }
  return formData;
};

/**
 * Add CSRF token to request headers
 */
export const addCSRFHeader = async (headers = {}) => {
  const token = await getCSRFToken();
  if (token) {
    return {
      ...headers,
      'X-CSRF-TOKEN': token
    };
  }
  return headers;
};

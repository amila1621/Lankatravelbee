/**
 * Security utilities for protecting against common web vulnerabilities
 * Implements OWASP security best practices
 */

// Input sanitization to prevent XSS attacks
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent basic XSS
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/vbscript:/gi, '') // Remove vbscript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers like onclick=
    .trim();
}

// SQL injection prevention for search queries
export function sanitizeSearchQuery(query: string): string {
  if (typeof query !== 'string') {
    return '';
  }

  // Allow only alphanumeric, spaces, and basic punctuation
  return query
    .replace(/['"`;\\]/g, '') // Remove quotes, semicolons, backslashes
    .replace(/--/g, '') // Remove SQL comment syntax
    .replace(/\/\*/g, '') // Remove start of block comment
    .replace(/\*\//g, '') // Remove end of block comment
    .trim()
    .substring(0, 100); // Limit length
}

// Email validation with security considerations
export function isValidEmail(email: string): boolean {
  if (typeof email !== 'string') {
    return false;
  }

  // Basic email regex that prevents common injection attempts
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  return emailRegex.test(email) && 
         email.length <= 254 && // RFC 5322 limit
         !email.includes('..') && // Prevent consecutive dots
         !email.includes('<') && // Prevent XSS
         !email.includes('>');
}

// Phone number validation
export function isValidPhone(phone: string): boolean {
  if (typeof phone !== 'string') {
    return false;
  }

  // Allow only numbers, spaces, hyphens, parentheses, and plus
  const phoneRegex = /^[\d\s\-\(\)\+]{7,20}$/;
  return phoneRegex.test(phone);
}

// URL validation to prevent SSRF attacks
export function isValidURL(url: string): boolean {
  if (typeof url !== 'string') {
    return false;
  }

  try {
    const parsedUrl = new URL(url);
    
    // Only allow HTTP and HTTPS protocols
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return false;
    }

    // Prevent localhost and private IP access
    const hostname = parsedUrl.hostname.toLowerCase();
    if (hostname === 'localhost' || 
        hostname === '127.0.0.1' ||
        hostname.startsWith('192.168.') ||
        hostname.startsWith('10.') ||
        hostname.startsWith('172.16.') ||
        hostname.startsWith('172.17.') ||
        hostname.startsWith('172.18.') ||
        hostname.startsWith('172.19.') ||
        hostname.startsWith('172.20.') ||
        hostname.startsWith('172.21.') ||
        hostname.startsWith('172.22.') ||
        hostname.startsWith('172.23.') ||
        hostname.startsWith('172.24.') ||
        hostname.startsWith('172.25.') ||
        hostname.startsWith('172.26.') ||
        hostname.startsWith('172.27.') ||
        hostname.startsWith('172.28.') ||
        hostname.startsWith('172.29.') ||
        hostname.startsWith('172.30.') ||
        hostname.startsWith('172.31.')) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

// Content Security Policy nonce generation
export function generateNonce(): string {
  // Generate cryptographically secure random nonce
  if (typeof window !== 'undefined' && window.crypto) {
    const array = new Uint8Array(16);
    window.crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array)).replace(/[+/=]/g, '');
  }
  
  // Fallback for server-side
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

// Rate limiting helper (client-side)
export class ClientRateLimit {
  private attempts: Map<string, number[]> = new Map();
  private readonly maxAttempts: number;
  private readonly windowMs: number;

  constructor(maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    // Get existing attempts for this identifier
    const attempts = this.attempts.get(identifier) || [];
    
    // Filter out attempts outside the current window
    const recentAttempts = attempts.filter(time => time > windowStart);
    
    // Update the attempts list
    this.attempts.set(identifier, recentAttempts);
    
    // Check if under the limit
    if (recentAttempts.length >= this.maxAttempts) {
      return false;
    }
    
    // Record this attempt
    recentAttempts.push(now);
    this.attempts.set(identifier, recentAttempts);
    
    return true;
  }

  reset(identifier: string): void {
    this.attempts.delete(identifier);
  }
}

// CSRF token validation helper
export function validateCSRFToken(token: string, sessionToken: string): boolean {
  if (!token || !sessionToken) {
    return false;
  }

  // Simple token comparison (in production, use more sophisticated HMAC)
  return token === sessionToken;
}

// File upload security validation
export function validateFileUpload(file: File): { isValid: boolean; error?: string } {
  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return { isValid: false, error: 'File size exceeds 5MB limit' };
  }

  // Allowed file types for a travel website
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
    'text/plain'
  ];

  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: 'File type not allowed' };
  }

  // Check file name for suspicious content
  const fileName = file.name.toLowerCase();
  const suspiciousExtensions = ['.exe', '.php', '.asp', '.jsp', '.js'];
  
  for (const ext of suspiciousExtensions) {
    if (fileName.endsWith(ext)) {
      return { isValid: false, error: 'Suspicious file extension' };
    }
  }

  return { isValid: true };
}

// Environment variable security check
export function validateEnvironment(): { isSecure: boolean; warnings: string[] } {
  const warnings: string[] = [];
  let isSecure = true;

  // Check for debug mode in production
  if (process.env.NODE_ENV === 'production' && 
      process.env.NEXT_PUBLIC_DEBUG === 'true') {
    warnings.push('Debug mode is enabled in production');
    isSecure = false;
  }

  // Check for development URLs in production
  if (process.env.NODE_ENV === 'production' && 
      process.env.NEXT_PUBLIC_SITE_URL?.includes('localhost')) {
    warnings.push('Development URL detected in production environment');
    isSecure = false;
  }

  // Check for missing HTTPS in production
  if (process.env.NODE_ENV === 'production' && 
      process.env.NEXT_PUBLIC_SITE_URL?.startsWith('http://')) {
    warnings.push('HTTPS not enforced in production');
    isSecure = false;
  }

  return { isSecure, warnings };
}

// Security headers validation
export function getSecurityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  };
}

// Initialize security monitoring
if (typeof window !== 'undefined') {
  // Monitor for XSS attempts
  window.addEventListener('error', (event) => {
    if (event.message && event.message.includes('script')) {
      console.warn('Potential XSS attempt detected:', event);
    }
  });

  // Monitor for suspicious activity
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.tagName === 'A') {
      const href = target.getAttribute('href');
      if (href && !isValidURL(href)) {
        event.preventDefault();
        console.warn('Suspicious URL blocked:', href);
      }
    }
  });
}

export default {
  sanitizeInput,
  sanitizeSearchQuery,
  isValidEmail,
  isValidPhone,
  isValidURL,
  generateNonce,
  ClientRateLimit,
  validateCSRFToken,
  validateFileUpload,
  validateEnvironment,
  getSecurityHeaders,
};
// Third-party script optimization utility
// This script helps optimize the loading of third-party scripts for better performance

export class ThirdPartyScriptManager {
  constructor() {
    this.loadedScripts = new Set();
    this.pendingScripts = new Map();
  }

  // Load Google Tag Manager with delay
  loadGoogleTagManager(gtmId, delay = 3000) {
    if (typeof window === 'undefined' || this.loadedScripts.has('gtm')) return;
    
    setTimeout(() => {
      // GTM Script
      const gtmScript = document.createElement('script');
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
      
      // Initialize dataLayer
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'gtm.start': new Date().getTime(),
        event: 'gtm.js'
      });
      
      document.head.appendChild(gtmScript);
      this.loadedScripts.add('gtm');
      
      console.log('Google Tag Manager loaded');
    }, delay);
  }

  // Load Google Analytics with delay
  loadGoogleAnalytics(gaId, delay = 3000) {
    if (this.loadedScripts.has('ga')) return;
    
    setTimeout(() => {
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      
      window.gtag = window.gtag || function(...args: unknown[]) {
        (window.gtag.q = window.gtag.q || []).push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', gaId, {
        anonymize_ip: true,
        cookie_flags: 'SameSite=None;Secure'
      });
      
      document.head.appendChild(gaScript);
      this.loadedScripts.add('ga');
      
      console.log('Google Analytics loaded');
    }, delay);
  }

  // Load Facebook Pixel with delay
  loadFacebookPixel(pixelId, delay = 4000) {
    if (this.loadedScripts.has('fbpixel')) return;
    
    setTimeout(() => {
      (function(f: any, b: any, e: any, v: any, n: any, t: any, s: any) {
        if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod(...arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)
      })(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      
      window.fbq('init', pixelId);
      window.fbq('track', 'PageView');
      
      this.loadedScripts.add('fbpixel');
      console.log('Facebook Pixel loaded');
    }, delay);
  }

  // Load YouTube API when needed
  loadYouTubeAPI() {
    return new Promise((resolve) => {
      if (this.loadedScripts.has('youtube')) {
        resolve(window.YT);
        return;
      }

      window.onYouTubeIframeAPIReady = () => {
        this.loadedScripts.add('youtube');
        resolve(window.YT);
      };

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    });
  }

  // Load script on user interaction
  loadOnInteraction(scriptLoader, events = ['click', 'touchstart', 'keydown']) {
    const loadScript = () => {
      scriptLoader();
      events.forEach(event => {
        document.removeEventListener(event, loadScript);
      });
    };

    events.forEach(event => {
      document.addEventListener(event, loadScript, { once: true, passive: true });
    });
  }

  // Load script when element comes into view
  loadOnIntersection(scriptLoader, targetSelector = 'body') {
    const target = document.querySelector(targetSelector);
    if (!target) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          scriptLoader();
          observer.unobserve(target);
        }
      });
    }, { rootMargin: '100px' });

    observer.observe(target);
  }

  // Preload script without executing
  preloadScript(src) {
    if (this.loadedScripts.has(src)) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'script';
    link.href = src;
    document.head.appendChild(link);
  }

  // Load critical scripts immediately, others with delay
  initializeOptimizedLoading() {
    // Load GTM on user interaction or after 3 seconds
    this.loadOnInteraction(() => {
      this.loadGoogleTagManager('GTM-TLB8N8FN');
    });

    // Load GA after initial page load
    // GA4 is managed via GTM-TLB8N8FN — remove standalone GA load to avoid duplicate tracking
    // this.loadGoogleAnalytics('GA-XXXXXXX');

    // Load Facebook Pixel on scroll or after 4 seconds
    let hasScrolled = false;
    const loadFBPixel = () => {
      if (!hasScrolled) {
        hasScrolled = true;
        this.loadFacebookPixel('XXXXXXXXXX');
      }
    };

    window.addEventListener('scroll', loadFBPixel, { once: true, passive: true });
    setTimeout(loadFBPixel, 4000);
  }
}

// Core Web Vitals tracking utility
export class WebVitalsTracker {
  constructor() {
    this.metrics = {};
  }

  // Track Core Web Vitals
  async trackWebVitals() {
    try {
      const { getCLS, getFID, getFCP, getLCP, getTTFB } = await import('web-vitals');

      getCLS((metric) => {
        this.metrics.CLS = metric;
        this.sendMetric('CLS', metric);
      });

      getFID((metric) => {
        this.metrics.FID = metric;
        this.sendMetric('FID', metric);
      });

      getFCP((metric) => {
        this.metrics.FCP = metric;
        this.sendMetric('FCP', metric);
      });

      getLCP((metric) => {
        this.metrics.LCP = metric;
        this.sendMetric('LCP', metric);
      });

      getTTFB((metric) => {
        this.metrics.TTFB = metric;
        this.sendMetric('TTFB', metric);
      });
    } catch (error) {
      console.warn('Web Vitals tracking not available:', error);
    }
  }

  // Send metric to analytics
  sendMetric(name, metric) {
    // Send to Google Analytics if available
    if (window.gtag) {
      window.gtag('event', name, {
        event_category: 'Web Vitals',
        event_label: metric.id,
        value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
        non_interaction: true,
      });
    }

    // Send to custom analytics endpoint
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/analytics/web-vitals', JSON.stringify({
        name,
        value: metric.value,
        id: metric.id,
        delta: metric.delta,
        url: window.location.href,
        timestamp: Date.now()
      }));
    }

    console.log(`Web Vital ${name}:`, metric);
  }

  // Get all collected metrics
  getMetrics() {
    return this.metrics;
  }
}

// Performance monitoring utility
export class PerformanceMonitor {
  constructor() {
    this.startTime = performance.now();
    this.metrics = {
      navigationStart: 0,
      domContentLoaded: 0,
      loadComplete: 0,
      firstPaint: 0,
      firstContentfulPaint: 0
    };
  }

  // Initialize performance monitoring
  init() {
    // Monitor DOM events
    document.addEventListener('DOMContentLoaded', () => {
      this.metrics.domContentLoaded = performance.now() - this.startTime;
      this.logMetric('DOM Content Loaded', this.metrics.domContentLoaded);
    });

    window.addEventListener('load', () => {
      this.metrics.loadComplete = performance.now() - this.startTime;
      this.logMetric('Load Complete', this.metrics.loadComplete);
      
      // Get navigation timing
      this.collectNavigationTiming();
      
      // Get paint metrics
      this.collectPaintMetrics();
    });
  }

  // Collect navigation timing metrics
  collectNavigationTiming() {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation) {
      this.metrics.navigationStart = navigation.loadEventEnd - navigation.navigationStart;
      this.logMetric('Navigation Complete', this.metrics.navigationStart);
    }
  }

  // Collect paint metrics
  collectPaintMetrics() {
    const paintMetrics = performance.getEntriesByType('paint');
    paintMetrics.forEach(metric => {
      if (metric.name === 'first-paint') {
        this.metrics.firstPaint = metric.startTime;
        this.logMetric('First Paint', metric.startTime);
      } else if (metric.name === 'first-contentful-paint') {
        this.metrics.firstContentfulPaint = metric.startTime;
        this.logMetric('First Contentful Paint', metric.startTime);
      }
    });
  }

  // Log performance metric
  logMetric(name, value) {
    console.log(`Performance: ${name} - ${Math.round(value)}ms`);
  }

  // Get performance summary
  getSummary() {
    return {
      ...this.metrics,
      totalLoadTime: performance.now() - this.startTime
    };
  }
}

// Initialize performance optimization
export function initializePerformanceOptimizations() {
  const scriptManager = new ThirdPartyScriptManager();
  const webVitalsTracker = new WebVitalsTracker();
  const performanceMonitor = new PerformanceMonitor();

  // Start monitoring
  performanceMonitor.init();
  
  // Track Core Web Vitals
  webVitalsTracker.trackWebVitals();
  
  // Optimize third-party script loading
  scriptManager.initializeOptimizedLoading();

  // Return instances for further use
  return {
    scriptManager,
    webVitalsTracker,
    performanceMonitor
  };
}

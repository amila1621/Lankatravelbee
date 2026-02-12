/**
 * Performance monitoring utilities for Core Web Vitals
 * Tracks and reports performance metrics to optimize user experience
 */

interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private observer: PerformanceObserver | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeObserver();
    }
  }

  private initializeObserver() {
    try {
      // Observe Core Web Vitals
      this.observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.handlePerformanceEntry(entry);
        }
      });

      // Observe different types of performance entries
      this.observer.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint', 'layout-shift', 'first-input'] });
    } catch (error) {
      console.warn('PerformanceObserver not supported:', error);
    }
  }

  private handlePerformanceEntry(entry: PerformanceEntry) {
    switch (entry.entryType) {
      case 'largest-contentful-paint':
        this.recordLCP(entry as PerformanceEventTiming);
        break;
      case 'first-input':
        this.recordFID(entry as PerformanceEventTiming);
        break;
      case 'layout-shift':
        if (!(entry as any).hadRecentInput) {
          this.recordCLS(entry as any);
        }
        break;
      case 'navigation':
        this.recordNavigationTiming(entry as PerformanceNavigationTiming);
        break;
      case 'paint':
        this.recordPaintTiming(entry);
        break;
    }
  }

  private recordLCP(entry: PerformanceEventTiming) {
    const value = entry.startTime;
    const rating = value <= 2500 ? 'good' : value <= 4000 ? 'needs-improvement' : 'poor';
    
    this.addMetric({
      name: 'LCP',
      value,
      rating,
      timestamp: Date.now()
    });
  }

  private recordFID(entry: PerformanceEventTiming) {
    const value = entry.processingStart - entry.startTime;
    const rating = value <= 100 ? 'good' : value <= 300 ? 'needs-improvement' : 'poor';
    
    this.addMetric({
      name: 'FID',
      value,
      rating,
      timestamp: Date.now()
    });
  }

  private recordCLS(entry: any) {
    const value = entry.value;
    const rating = value <= 0.1 ? 'good' : value <= 0.25 ? 'needs-improvement' : 'poor';
    
    this.addMetric({
      name: 'CLS',
      value,
      rating,
      timestamp: Date.now()
    });
  }

  private recordNavigationTiming(entry: PerformanceNavigationTiming) {
    const ttfb = entry.responseStart - entry.requestStart;
    const rating = ttfb <= 800 ? 'good' : ttfb <= 1800 ? 'needs-improvement' : 'poor';
    
    this.addMetric({
      name: 'TTFB',
      value: ttfb,
      rating,
      timestamp: Date.now()
    });

    // DOM Content Loaded
    const dcl = entry.domContentLoadedEventEnd - entry.domContentLoadedEventStart;
    this.addMetric({
      name: 'DCL',
      value: dcl,
      rating: dcl <= 1000 ? 'good' : dcl <= 2000 ? 'needs-improvement' : 'poor',
      timestamp: Date.now()
    });
  }

  private recordPaintTiming(entry: PerformanceEntry) {
    const rating = entry.startTime <= 1000 ? 'good' : entry.startTime <= 2000 ? 'needs-improvement' : 'poor';
    
    this.addMetric({
      name: entry.name === 'first-paint' ? 'FP' : 'FCP',
      value: entry.startTime,
      rating,
      timestamp: Date.now()
    });
  }

  private addMetric(metric: PerformanceMetric) {
    this.metrics.push(metric);
    
    // Log performance issues in development
    if (process.env.NODE_ENV === 'development' && metric.rating === 'poor') {
      console.warn(`Poor ${metric.name} performance: ${metric.value.toFixed(2)}ms`);
    }

    // Keep only latest 50 metrics
    if (this.metrics.length > 50) {
      this.metrics = this.metrics.slice(-50);
    }
  }

  // Public methods for getting performance data
  getMetrics(): PerformanceMetric[] {
    return [...this.metrics];
  }

  getLatestMetric(name: string): PerformanceMetric | undefined {
    return this.metrics.filter(m => m.name === name).pop();
  }

  getAverageMetric(name: string): number {
    const metrics = this.metrics.filter(m => m.name === name);
    if (metrics.length === 0) return 0;
    
    return metrics.reduce((sum, m) => sum + m.value, 0) / metrics.length;
  }

  // Bundle size monitoring
  measureBundleSize() {
    if (typeof window === 'undefined') return;

    const scripts = Array.from(document.querySelectorAll('script[src]'));
    let totalSize = 0;

    scripts.forEach(script => {
      const src = script.getAttribute('src');
      if (src && src.includes('/_next/static/')) {
        // Estimate size based on script URL (this is approximate)
        fetch(src, { method: 'HEAD' })
          .then(response => {
            const size = response.headers.get('content-length');
            if (size) {
              totalSize += parseInt(size);
              this.addMetric({
                name: 'BUNDLE_SIZE',
                value: totalSize,
                rating: totalSize <= 250000 ? 'good' : totalSize <= 500000 ? 'needs-improvement' : 'poor',
                timestamp: Date.now()
              });
            }
          })
          .catch(() => {
            // Ignore errors for bundle size measurement
          });
      }
    });
  }

  // Image loading performance
  measureImageLoading() {
    if (typeof window === 'undefined') return;

    const images = Array.from(document.querySelectorAll('img'));
    let loadedImages = 0;
    const startTime = performance.now();

    images.forEach(img => {
      if (img.complete) {
        loadedImages++;
      } else {
        img.addEventListener('load', () => {
          loadedImages++;
          if (loadedImages === images.length) {
            const loadTime = performance.now() - startTime;
            this.addMetric({
              name: 'IMAGE_LOAD_TIME',
              value: loadTime,
              rating: loadTime <= 1000 ? 'good' : loadTime <= 2000 ? 'needs-improvement' : 'poor',
              timestamp: Date.now()
            });
          }
        });
      }
    });
  }

  // Generate performance report
  generateReport(): {
    summary: Record<string, { latest: number; average: number; rating: string }>;
    recommendations: string[];
  } {
    const metricNames = [...new Set(this.metrics.map(m => m.name))];
    const summary: Record<string, { latest: number; average: number; rating: string }> = {};
    const recommendations: string[] = [];

    metricNames.forEach(name => {
      const latest = this.getLatestMetric(name);
      const average = this.getAverageMetric(name);
      
      if (latest) {
        summary[name] = {
          latest: latest.value,
          average,
          rating: latest.rating
        };

        // Add recommendations for poor performance
        if (latest.rating === 'poor') {
          switch (name) {
            case 'LCP':
              recommendations.push('Optimize images and use Next.js Image component for faster loading');
              break;
            case 'FID':
              recommendations.push('Reduce JavaScript execution time and use code splitting');
              break;
            case 'CLS':
              recommendations.push('Define image dimensions and avoid dynamically inserted content');
              break;
            case 'TTFB':
              recommendations.push('Optimize server response time and consider CDN');
              break;
            case 'BUNDLE_SIZE':
              recommendations.push('Reduce bundle size with tree shaking and dynamic imports');
              break;
          }
        }
      }
    });

    return { summary, recommendations };
  }

  // Clean up observer
  disconnect() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

// Singleton instance
let performanceMonitor: PerformanceMonitor | null = null;

export function getPerformanceMonitor(): PerformanceMonitor {
  if (!performanceMonitor) {
    performanceMonitor = new PerformanceMonitor();
  }
  return performanceMonitor;
}

// Hook for React components
export function usePerformanceMonitor() {
  const monitor = getPerformanceMonitor();
  
  return {
    metrics: monitor.getMetrics(),
    getLatestMetric: (name: string) => monitor.getLatestMetric(name),
    getAverageMetric: (name: string) => monitor.getAverageMetric(name),
    generateReport: () => monitor.generateReport(),
    measureBundleSize: () => monitor.measureBundleSize(),
    measureImageLoading: () => monitor.measureImageLoading(),
  };
}

// Initialize monitoring in browser
if (typeof window !== 'undefined') {
  // Start monitoring after page load
  window.addEventListener('load', () => {
    const monitor = getPerformanceMonitor();
    monitor.measureBundleSize();
    monitor.measureImageLoading();
  });

  // Report performance on page unload (for analytics)
  window.addEventListener('beforeunload', () => {
    const monitor = getPerformanceMonitor();
    const report = monitor.generateReport();
    
    // Send to analytics (if configured)
    if (process.env.NODE_ENV === 'production') {
      // Example: Send to Google Analytics or other analytics service
      console.log('Performance Report:', report);
    }
  });
}

export default PerformanceMonitor;
// SEO Validation and Testing Utilities
// Comprehensive SEO checker following Google's guidelines

export interface SEOCheckResult {
  category: string;
  test: string;
  status: 'pass' | 'warning' | 'fail';
  message: string;
  score: number;
  recommendation?: string;
}

export interface SEOAuditResult {
  overallScore: number;
  results: SEOCheckResult[];
  summary: {
    passed: number;
    warnings: number;
    failed: number;
  };
}

export class SEOValidator {
  private document: Document;
  private url: string;

  constructor(doc: Document = document, currentUrl: string = window.location.href) {
    this.document = doc;
    this.url = currentUrl;
  }

  // Main audit function
  public async performAudit(): Promise<SEOAuditResult> {
    const results: SEOCheckResult[] = [
      ...this.checkMetaTags(),
      ...this.checkStructuredData(),
      ...this.checkImages(),
      ...this.checkLinks(),
      ...this.checkPerformance(),
      ...this.checkAccessibility(),
      ...this.checkTechnicalSEO(),
    ];

    const summary = this.calculateSummary(results);
    const overallScore = this.calculateOverallScore(summary);

    return {
      overallScore,
      results,
      summary,
    };
  }

  // Meta tags validation
  private checkMetaTags(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];

    // Title tag
    const title = this.document.querySelector('title')?.textContent;
    if (!title) {
      results.push({
        category: 'Meta Tags',
        test: 'Title Tag',
        status: 'fail',
        message: 'Missing title tag',
        score: 0,
        recommendation: 'Add a descriptive title tag (50-60 characters)',
      });
    } else if (title.length < 30) {
      results.push({
        category: 'Meta Tags',
        test: 'Title Tag',
        status: 'warning',
        message: `Title is too short (${title.length} characters)`,
        score: 5,
        recommendation: 'Title should be 50-60 characters for optimal display',
      });
    } else if (title.length > 60) {
      results.push({
        category: 'Meta Tags',
        test: 'Title Tag',
        status: 'warning',
        message: `Title may be truncated (${title.length} characters)`,
        score: 7,
        recommendation: 'Keep title under 60 characters to avoid truncation',
      });
    } else {
      results.push({
        category: 'Meta Tags',
        test: 'Title Tag',
        status: 'pass',
        message: `Title tag is optimal length (${title.length} characters)`,
        score: 10,
      });
    }

    // Meta description
    const description = this.document.querySelector('meta[name="description"]')?.getAttribute('content');
    if (!description) {
      results.push({
        category: 'Meta Tags',
        test: 'Meta Description',
        status: 'fail',
        message: 'Missing meta description',
        score: 0,
        recommendation: 'Add meta description (150-160 characters)',
      });
    } else if (description.length < 120) {
      results.push({
        category: 'Meta Tags',
        test: 'Meta Description',
        status: 'warning',
        message: `Meta description is too short (${description.length} characters)`,
        score: 5,
        recommendation: 'Meta description should be 150-160 characters',
      });
    } else if (description.length > 160) {
      results.push({
        category: 'Meta Tags',
        test: 'Meta Description',
        status: 'warning',
        message: `Meta description may be truncated (${description.length} characters)`,
        score: 7,
        recommendation: 'Keep meta description under 160 characters',
      });
    } else {
      results.push({
        category: 'Meta Tags',
        test: 'Meta Description',
        status: 'pass',
        message: `Meta description is optimal length (${description.length} characters)`,
        score: 10,
      });
    }

    // Open Graph tags
    const ogTitle = this.document.querySelector('meta[property="og:title"]')?.getAttribute('content');
    const ogDescription = this.document.querySelector('meta[property="og:description"]')?.getAttribute('content');
    const ogImage = this.document.querySelector('meta[property="og:image"]')?.getAttribute('content');

    if (ogTitle && ogDescription && ogImage) {
      results.push({
        category: 'Meta Tags',
        test: 'Open Graph',
        status: 'pass',
        message: 'Open Graph meta tags are present',
        score: 10,
      });
    } else {
      results.push({
        category: 'Meta Tags',
        test: 'Open Graph',
        status: 'warning',
        message: 'Some Open Graph meta tags are missing',
        score: 5,
        recommendation: 'Add og:title, og:description, and og:image for better social sharing',
      });
    }

    // Canonical tag
    const canonical = this.document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    if (canonical) {
      results.push({
        category: 'Meta Tags',
        test: 'Canonical URL',
        status: 'pass',
        message: 'Canonical URL is present',
        score: 10,
      });
    } else {
      results.push({
        category: 'Meta Tags',
        test: 'Canonical URL',
        status: 'warning',
        message: 'Missing canonical URL',
        score: 5,
        recommendation: 'Add canonical URL to avoid duplicate content issues',
      });
    }

    return results;
  }

  // Structured data validation
  private checkStructuredData(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];
    const jsonLdElements = this.document.querySelectorAll('script[type="application/ld+json"]');

    if (jsonLdElements.length === 0) {
      results.push({
        category: 'Structured Data',
        test: 'JSON-LD Schema',
        status: 'fail',
        message: 'No structured data found',
        score: 0,
        recommendation: 'Add JSON-LD structured data for better search engine understanding',
      });
    } else {
      let validSchemas = 0;
      let totalSchemas = 0;

      jsonLdElements.forEach((element) => {
        totalSchemas++;
        try {
          const data = JSON.parse(element.textContent || '');
          if (data['@context'] && data['@type']) {
            validSchemas++;
          }
        } catch (error) {
          // Invalid JSON
        }
      });

      if (validSchemas === totalSchemas) {
        results.push({
          category: 'Structured Data',
          test: 'JSON-LD Schema',
          status: 'pass',
          message: `${validSchemas} valid structured data schemas found`,
          score: 10,
        });
      } else {
        results.push({
          category: 'Structured Data',
          test: 'JSON-LD Schema',
          status: 'warning',
          message: `${validSchemas}/${totalSchemas} schemas are valid`,
          score: 5,
          recommendation: 'Check and fix invalid JSON-LD schemas',
        });
      }
    }

    return results;
  }

  // Image optimization check
  private checkImages(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];
    const images = this.document.querySelectorAll('img');
    let imagesWithAlt = 0;
    let imagesWithoutAlt = 0;
    let nextJsImages = 0;

    images.forEach((img) => {
      const alt = img.getAttribute('alt');
      const src = img.getAttribute('src');
      
      // Check for Next.js optimized images
      if (src?.includes('/_next/image') || img.getAttribute('data-nimg')) {
        nextJsImages++;
      }

      if (alt !== null && alt.trim() !== '') {
        imagesWithAlt++;
      } else {
        imagesWithoutAlt++;
      }
    });

    if (images.length === 0) {
      results.push({
        category: 'Images',
        test: 'Image Optimization',
        status: 'pass',
        message: 'No images found on page',
        score: 10,
      });
    } else {
      // Alt text check
      if (imagesWithoutAlt === 0) {
        results.push({
          category: 'Images',
          test: 'Alt Text',
          status: 'pass',
          message: `All ${images.length} images have alt text`,
          score: 10,
        });
      } else {
        results.push({
          category: 'Images',
          test: 'Alt Text',
          status: 'warning',
          message: `${imagesWithoutAlt}/${images.length} images missing alt text`,
          score: 5,
          recommendation: 'Add descriptive alt text to all images for accessibility and SEO',
        });
      }

      // Next.js Image optimization check
      const optimizedPercentage = (nextJsImages / images.length) * 100;
      if (optimizedPercentage >= 80) {
        results.push({
          category: 'Images',
          test: 'Image Optimization',
          status: 'pass',
          message: `${Math.round(optimizedPercentage)}% of images are optimized`,
          score: 10,
        });
      } else if (optimizedPercentage >= 50) {
        results.push({
          category: 'Images',
          test: 'Image Optimization',
          status: 'warning',
          message: `${Math.round(optimizedPercentage)}% of images are optimized`,
          score: 7,
          recommendation: 'Use Next.js Image component for better performance',
        });
      } else {
        results.push({
          category: 'Images',
          test: 'Image Optimization',
          status: 'fail',
          message: `Only ${Math.round(optimizedPercentage)}% of images are optimized`,
          score: 3,
          recommendation: 'Replace <img> tags with Next.js Image component for better performance and SEO',
        });
      }
    }

    return results;
  }

  // Links validation
  private checkLinks(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];
    const links = this.document.querySelectorAll('a[href]');
    let internalLinks = 0;
    let externalLinks = 0;
    let linksWithoutText = 0;

    links.forEach((link) => {
      const href = link.getAttribute('href');
      const text = link.textContent?.trim();

      if (!text || text === '') {
        linksWithoutText++;
      }

      if (href?.startsWith('http') && !href.includes(window.location.hostname)) {
        externalLinks++;
      } else if (href?.startsWith('/') || href?.startsWith('#') || href?.includes(window.location.hostname)) {
        internalLinks++;
      }
    });

    // Internal linking check
    if (internalLinks >= 3) {
      results.push({
        category: 'Links',
        test: 'Internal Linking',
        status: 'pass',
        message: `${internalLinks} internal links found`,
        score: 10,
      });
    } else if (internalLinks >= 1) {
      results.push({
        category: 'Links',
        test: 'Internal Linking',
        status: 'warning',
        message: `Only ${internalLinks} internal links found`,
        score: 6,
        recommendation: 'Add more internal links to improve navigation and SEO',
      });
    } else {
      results.push({
        category: 'Links',
        test: 'Internal Linking',
        status: 'fail',
        message: 'No internal links found',
        score: 0,
        recommendation: 'Add internal links to related pages and content',
      });
    }

    // Anchor text check
    if (linksWithoutText === 0) {
      results.push({
        category: 'Links',
        test: 'Anchor Text',
        status: 'pass',
        message: 'All links have descriptive anchor text',
        score: 10,
      });
    } else {
      results.push({
        category: 'Links',
        test: 'Anchor Text',
        status: 'warning',
        message: `${linksWithoutText} links missing anchor text`,
        score: 5,
        recommendation: 'Add descriptive anchor text to all links',
      });
    }

    return results;
  }

  // Performance checks
  private checkPerformance(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];

    // Check for performance optimization indicators
    const hasWebVitalsScript = this.document.querySelector('script[src*="web-vitals"]') ||
                               this.document.textContent?.includes('web-vitals');

    if (hasWebVitalsScript) {
      results.push({
        category: 'Performance',
        test: 'Core Web Vitals Tracking',
        status: 'pass',
        message: 'Core Web Vitals tracking is implemented',
        score: 10,
      });
    } else {
      results.push({
        category: 'Performance',
        test: 'Core Web Vitals Tracking',
        status: 'warning',
        message: 'Core Web Vitals tracking not detected',
        score: 5,
        recommendation: 'Implement Core Web Vitals tracking for performance monitoring',
      });
    }

    return results;
  }

  // Accessibility checks
  private checkAccessibility(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];

    // Check for proper heading structure
    const headings = this.document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const h1Count = this.document.querySelectorAll('h1').length;

    if (h1Count === 1) {
      results.push({
        category: 'Accessibility',
        test: 'Heading Structure',
        status: 'pass',
        message: 'Proper H1 usage (single H1 found)',
        score: 10,
      });
    } else if (h1Count === 0) {
      results.push({
        category: 'Accessibility',
        test: 'Heading Structure',
        status: 'fail',
        message: 'No H1 heading found',
        score: 0,
        recommendation: 'Add a single H1 heading to the page',
      });
    } else {
      results.push({
        category: 'Accessibility',
        test: 'Heading Structure',
        status: 'warning',
        message: `Multiple H1 headings found (${h1Count})`,
        score: 5,
        recommendation: 'Use only one H1 heading per page',
      });
    }

    // Check for lang attribute
    const htmlLang = this.document.documentElement.getAttribute('lang');
    if (htmlLang) {
      results.push({
        category: 'Accessibility',
        test: 'Language Declaration',
        status: 'pass',
        message: `Language declared as "${htmlLang}"`,
        score: 10,
      });
    } else {
      results.push({
        category: 'Accessibility',
        test: 'Language Declaration',
        status: 'fail',
        message: 'Missing lang attribute on html element',
        score: 0,
        recommendation: 'Add lang attribute to html element',
      });
    }

    return results;
  }

  // Technical SEO checks
  private checkTechnicalSEO(): SEOCheckResult[] {
    const results: SEOCheckResult[] = [];

    // Check for robots meta tag
    const robotsMeta = this.document.querySelector('meta[name="robots"]')?.getAttribute('content');
    if (robotsMeta && robotsMeta.includes('noindex')) {
      results.push({
        category: 'Technical SEO',
        test: 'Robots Meta Tag',
        status: 'warning',
        message: 'Page is set to noindex',
        score: 5,
        recommendation: 'Remove noindex if this page should be indexed',
      });
    } else {
      results.push({
        category: 'Technical SEO',
        test: 'Robots Meta Tag',
        status: 'pass',
        message: 'Page is indexable',
        score: 10,
      });
    }

    // Check for manifest file
    const manifest = this.document.querySelector('link[rel="manifest"]');
    if (manifest) {
      results.push({
        category: 'Technical SEO',
        test: 'PWA Manifest',
        status: 'pass',
        message: 'PWA manifest found',
        score: 10,
      });
    } else {
      results.push({
        category: 'Technical SEO',
        test: 'PWA Manifest',
        status: 'warning',
        message: 'No PWA manifest found',
        score: 7,
        recommendation: 'Add PWA manifest for better mobile experience',
      });
    }

    return results;
  }

  private calculateSummary(results: SEOCheckResult[]) {
    return {
      passed: results.filter(r => r.status === 'pass').length,
      warnings: results.filter(r => r.status === 'warning').length,
      failed: results.filter(r => r.status === 'fail').length,
    };
  }

  private calculateOverallScore(summary: { passed: number; warnings: number; failed: number }): number {
    const total = summary.passed + summary.warnings + summary.failed;
    if (total === 0) return 100;
    
    const weightedScore = (summary.passed * 10 + summary.warnings * 5) / total;
    return Math.round(weightedScore);
  }
}

// Helper function to run SEO audit
export async function runSEOAudit(): Promise<SEOAuditResult> {
  const validator = new SEOValidator();
  return await validator.performAudit();
}

// Helper function to generate SEO report
export function generateSEOReport(auditResult: SEOAuditResult): string {
  const { overallScore, results, summary } = auditResult;
  
  let report = `SEO Audit Report\n`;
  report += `=================\n\n`;
  report += `Overall Score: ${overallScore}/10\n`;
  report += `Passed: ${summary.passed} | Warnings: ${summary.warnings} | Failed: ${summary.failed}\n\n`;
  
  // Group by category
  const categories = [...new Set(results.map(r => r.category))];
  
  categories.forEach(category => {
    report += `${category}:\n`;
    report += `${'-'.repeat(category.length + 1)}\n`;
    
    const categoryResults = results.filter(r => r.category === category);
    categoryResults.forEach(result => {
      const statusIcon = result.status === 'pass' ? '✓' : result.status === 'warning' ? '⚠' : '✗';
      report += `${statusIcon} ${result.test}: ${result.message}`;
      if (result.recommendation) {
        report += ` (${result.recommendation})`;
      }
      report += `\n`;
    });
    report += `\n`;
  });
  
  return report;
}
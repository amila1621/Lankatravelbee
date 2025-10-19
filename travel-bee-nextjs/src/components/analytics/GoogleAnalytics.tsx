'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';

interface GoogleAnalyticsProps {
  gaId: string;
  gtmId?: string;
  debug?: boolean;
}

// Google Analytics 4 implementation
export default function GoogleAnalytics({ 
  gaId, 
  gtmId,
  debug = false 
}: GoogleAnalyticsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gtag) {
      // Track page views
      window.gtag('config', gaId, {
        page_path: pathname + searchParams.toString(),
        debug_mode: debug,
      });

      if (debug) {
        console.log('GA4 Page View:', pathname + searchParams.toString());
      }
    }
  }, [pathname, searchParams, gaId, debug]);

  return (
    <>
      {/* Google Analytics 4 */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          
          gtag('config', '${gaId}', {
            page_path: window.location.pathname,
            anonymize_ip: true,
            cookie_flags: 'SameSite=None;Secure',
            send_page_view: true
          });
          
          ${debug ? `gtag('config', '${gaId}', { debug_mode: true });` : ''}
        `}
      </Script>

      {/* Google Tag Manager (if provided) */}
      {gtmId && (
        <>
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
          
          {/* GTM noscript fallback */}
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        </>
      )}
    </>
  );
}

// Google Search Console verification component
export function GoogleSearchConsole({ verificationCode }: { verificationCode: string }) {
  return (
    <meta name="google-site-verification" content={verificationCode} />
  );
}

// Enhanced ecommerce tracking for tour bookings
export function trackTourView(tourId: string, tourName: string, category: string, price: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'view_item', {
      currency: 'USD',
      value: price,
      items: [
        {
          item_id: tourId,
          item_name: tourName,
          category: category,
          price: price,
          quantity: 1,
        },
      ],
    });
  }
}

export function trackQuoteRequest(tourId?: string, tourName?: string, category?: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'generate_lead', {
      currency: 'USD',
      value: 1,
      event_category: 'engagement',
      event_label: tourName || 'Free Quote Request',
      items: tourId ? [
        {
          item_id: tourId,
          item_name: tourName,
          category: category,
          quantity: 1,
        },
      ] : undefined,
    });
  }
}

export function trackContactFormSubmit(formType: string = 'contact') {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      event_category: 'engagement',
      event_label: formType,
      value: 1,
    });
  }
}

export function trackSearchQuery(query: string, resultsCount: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'search', {
      search_term: query,
      event_category: 'engagement',
      custom_parameters: {
        results_count: resultsCount,
      },
    });
  }
}

export function trackPageView(pagePath: string, pageTitle: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle,
    });
  }
}

export function trackFileDownload(fileName: string, fileType: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'file_download', {
      event_category: 'engagement',
      event_label: fileName,
      file_extension: fileType,
    });
  }
}

export function trackOutboundClick(url: string, linkText: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'click', {
      event_category: 'outbound',
      event_label: url,
      link_text: linkText,
    });
  }
}

export function trackVideoPlay(videoTitle: string, videoDuration?: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'video_play', {
      event_category: 'engagement',
      event_label: videoTitle,
      video_duration: videoDuration,
    });
  }
}

export function trackSocialShare(platform: string, contentType: string, contentId: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'share', {
      method: platform,
      content_type: contentType,
      content_id: contentId,
    });
  }
}

// User engagement tracking
export function trackScrollDepth(percentage: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'scroll', {
      event_category: 'engagement',
      event_label: `${percentage}%`,
      value: percentage,
    });
  }
}

export function trackTimeOnPage(timeInSeconds: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'timing_complete', {
      name: 'time_on_page',
      value: timeInSeconds,
      event_category: 'engagement',
    });
  }
}

// Travel-specific event tracking
export function trackDestinationInterest(destination: string, interactionType: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'destination_interest', {
      event_category: 'travel',
      event_label: destination,
      interaction_type: interactionType,
    });
  }
}

export function trackTravelDateSelection(checkinDate: string, checkoutDate: string, guests: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'travel_dates_selected', {
      event_category: 'travel',
      checkin_date: checkinDate,
      checkout_date: checkoutDate,
      number_of_guests: guests,
    });
  }
}

export function trackCarRentalInquiry(carType: string, location: string, duration: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'car_rental_inquiry', {
      event_category: 'travel',
      car_type: carType,
      pickup_location: location,
      rental_duration: duration,
    });
  }
}

// Declare gtag types for TypeScript
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'consent',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer: Record<string, unknown>[];
  }
}
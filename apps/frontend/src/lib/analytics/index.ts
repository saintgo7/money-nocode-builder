/**
 * Analytics Service
 * Tracks user events, page views, and custom metrics
 * Supports Google Analytics, Mixpanel, and PostHog
 */

type EventProperties = {
  [key: string]: string | number | boolean | undefined;
};

type UserProperties = {
  userId?: string;
  email?: string;
  tier?: string;
  [key: string]: string | number | boolean | undefined;
};

class Analytics {
  private static instance: Analytics;
  private isInitialized = false;

  private constructor() {}

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics();
    }
    return Analytics.instance;
  }

  /**
   * Initialize analytics services
   */
  init() {
    if (this.isInitialized) return;

    // Initialize Google Analytics
    if (process.env.NEXT_PUBLIC_GA_ID) {
      this.initGoogleAnalytics(process.env.NEXT_PUBLIC_GA_ID);
    }

    // Initialize Mixpanel
    if (process.env.NEXT_PUBLIC_MIXPANEL_TOKEN) {
      this.initMixpanel(process.env.NEXT_PUBLIC_MIXPANEL_TOKEN);
    }

    // Initialize PostHog
    if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      this.initPostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY);
    }

    this.isInitialized = true;
  }

  /**
   * Initialize Google Analytics
   */
  private initGoogleAnalytics(measurementId: string) {
    if (typeof window === 'undefined') return;

    // Load gtag.js script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
  }

  /**
   * Initialize Mixpanel
   */
  private initMixpanel(token: string) {
    if (typeof window === 'undefined') return;

    // Mixpanel initialization code
    // In production, you would load the actual Mixpanel library
    console.log('Mixpanel initialized with token:', token);
  }

  /**
   * Initialize PostHog
   */
  private initPostHog(apiKey: string) {
    if (typeof window === 'undefined') return;

    // PostHog initialization code
    // In production, you would load the actual PostHog library
    console.log('PostHog initialized with key:', apiKey);
  }

  /**
   * Track page view
   */
  pageView(url: string) {
    if (typeof window === 'undefined') return;

    // Google Analytics
    if (window.gtag) {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID!, {
        page_path: url,
      });
    }

    // Mixpanel
    if (window.mixpanel) {
      window.mixpanel.track('Page View', { url });
    }

    // PostHog
    if (window.posthog) {
      window.posthog.capture('$pageview', { url });
    }
  }

  /**
   * Track custom event
   */
  track(eventName: string, properties?: EventProperties) {
    if (typeof window === 'undefined') return;

    // Google Analytics
    if (window.gtag) {
      window.gtag('event', eventName, properties);
    }

    // Mixpanel
    if (window.mixpanel) {
      window.mixpanel.track(eventName, properties);
    }

    // PostHog
    if (window.posthog) {
      window.posthog.capture(eventName, properties);
    }

    // Console log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', eventName, properties);
    }
  }

  /**
   * Identify user
   */
  identify(userId: string, properties?: UserProperties) {
    if (typeof window === 'undefined') return;

    // Google Analytics
    if (window.gtag) {
      window.gtag('set', { user_id: userId });
      if (properties) {
        window.gtag('set', 'user_properties', properties);
      }
    }

    // Mixpanel
    if (window.mixpanel) {
      window.mixpanel.identify(userId);
      if (properties) {
        window.mixpanel.people.set(properties);
      }
    }

    // PostHog
    if (window.posthog) {
      window.posthog.identify(userId, properties);
    }

    console.log('User identified:', userId, properties);
  }

  /**
   * Reset user identity (on logout)
   */
  reset() {
    if (typeof window === 'undefined') return;

    // Mixpanel
    if (window.mixpanel) {
      window.mixpanel.reset();
    }

    // PostHog
    if (window.posthog) {
      window.posthog.reset();
    }

    console.log('Analytics reset');
  }

  /**
   * Track conversion
   */
  trackConversion(value: number, currency = 'USD') {
    if (typeof window === 'undefined') return;

    // Google Analytics
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        value,
        currency,
      });
    }

    this.track('Conversion', { value, currency });
  }

  /**
   * Track error
   */
  trackError(error: Error, context?: Record<string, any>) {
    if (typeof window === 'undefined') return;

    this.track('Error', {
      message: error.message,
      stack: error.stack,
      ...context,
    });
  }
}

// Extend window type
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    mixpanel: any;
    posthog: any;
  }
}

// Export singleton instance
export const analytics = Analytics.getInstance();

// Export common event tracking functions
export const trackEvent = (eventName: string, properties?: EventProperties) => {
  analytics.track(eventName, properties);
};

export const trackPageView = (url: string) => {
  analytics.pageView(url);
};

export const identifyUser = (userId: string, properties?: UserProperties) => {
  analytics.identify(userId, properties);
};

export const trackConversion = (value: number, currency?: string) => {
  analytics.trackConversion(value, currency);
};

export const trackError = (error: Error, context?: Record<string, any>) => {
  analytics.trackError(error, context);
};

export default analytics;

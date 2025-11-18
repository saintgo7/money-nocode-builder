/**
 * Analytics Hook
 * Custom React hook for tracking analytics events
 */

import { useEffect, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { analytics, trackEvent } from '@/lib/analytics';

export function useAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Track page views on route change
  useEffect(() => {
    if (pathname) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
      analytics.pageView(url);
    }
  }, [pathname, searchParams]);

  // Return track function for custom events
  const track = useCallback((eventName: string, properties?: Record<string, any>) => {
    trackEvent(eventName, properties);
  }, []);

  return { track };
}

/**
 * Hook for tracking button clicks
 */
export function useTrackClick(eventName: string, properties?: Record<string, any>) {
  return useCallback(() => {
    trackEvent(eventName, properties);
  }, [eventName, properties]);
}

/**
 * Hook for tracking form submissions
 */
export function useTrackForm(formName: string) {
  const trackSubmit = useCallback((success: boolean, data?: Record<string, any>) => {
    trackEvent(`${formName}_Submit`, {
      success,
      ...data,
    });
  }, [formName]);

  const trackError = useCallback((error: string) => {
    trackEvent(`${formName}_Error`, {
      error,
    });
  }, [formName]);

  return { trackSubmit, trackError };
}

/**
 * Hook for tracking feature usage
 */
export function useTrackFeature(featureName: string) {
  const trackUsage = useCallback((action: string, metadata?: Record<string, any>) => {
    trackEvent(`${featureName}_${action}`, metadata);
  }, [featureName]);

  return { trackUsage };
}

/**
 * Hook for tracking time on page
 */
export function useTrackTimeOnPage(pageName: string) {
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      trackEvent('Time_On_Page', {
        page: pageName,
        seconds: timeSpent,
      });
    };
  }, [pageName]);
}

/**
 * Hook for tracking scroll depth
 */
export function useTrackScrollDepth(pageName: string) {
  useEffect(() => {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    const reached = new Set<number>();

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      const scrollPercent = Math.round(
        ((scrollTop + windowHeight) / documentHeight) * 100
      );

      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;

        // Track milestone reached
        for (const milestone of milestones) {
          if (scrollPercent >= milestone && !reached.has(milestone)) {
            reached.add(milestone);
            trackEvent('Scroll_Depth', {
              page: pageName,
              depth: milestone,
            });
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pageName]);
}

/**
 * Hook for tracking video play
 */
export function useTrackVideo(videoName: string) {
  const trackPlay = useCallback(() => {
    trackEvent('Video_Play', { video: videoName });
  }, [videoName]);

  const trackPause = useCallback((currentTime: number) => {
    trackEvent('Video_Pause', { video: videoName, currentTime });
  }, [videoName]);

  const trackComplete = useCallback(() => {
    trackEvent('Video_Complete', { video: videoName });
  }, [videoName]);

  return { trackPlay, trackPause, trackComplete };
}

/**
 * Hook for tracking search
 */
export function useTrackSearch() {
  const trackSearch = useCallback((query: string, resultsCount: number) => {
    trackEvent('Search', {
      query,
      resultsCount,
    });
  }, []);

  return { trackSearch };
}

/**
 * Hook for tracking downloads
 */
export function useTrackDownload() {
  const trackDownload = useCallback((fileName: string, fileType: string) => {
    trackEvent('Download', {
      fileName,
      fileType,
    });
  }, []);

  return { trackDownload };
}

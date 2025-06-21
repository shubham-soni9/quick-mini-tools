'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { pageview, trackToolUsage, trackPageView } from '../analytics';

export const useAnalytics = () => {
  const pathname = usePathname();

  // Track page views automatically
  useEffect(() => {
    if (pathname) {
      pageview(pathname);
      trackPageView(pathname);
    }
  }, [pathname]);

  return {
    trackToolUsage,
    trackPageView,
  };
}; 
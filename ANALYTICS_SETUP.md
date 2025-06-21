# Google Analytics Setup

This project uses Google Analytics 4 (GA4) for tracking user interactions and page views.

## Setup Instructions

1. **Create a Google Analytics 4 Property**
   - Go to [Google Analytics](https://analytics.google.com/)
   - Create a new GA4 property for your website
   - Get your Measurement ID (starts with `G-`)

2. **Configure Environment Variables**
   - Copy `env.example` to `.env.local`
   - Replace `G-XXXXXXXXXX` with your actual Measurement ID:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. **Verify Installation**
   - Start your development server: `npm run dev`
   - Open your website and check the browser's Network tab
   - You should see requests to `googletagmanager.com`

## Usage

### Automatic Tracking
- Page views are automatically tracked
- Navigation between pages is logged

### Custom Event Tracking

```typescript
import { useAnalytics } from '@/lib/hooks/useAnalytics';

function MyComponent() {
  const { trackToolUsage } = useAnalytics();

  const handleToolUse = () => {
    trackToolUsage('base64-converter');
    // Your tool logic here
  };

  return <button onClick={handleToolUse}>Use Tool</button>;
}
```

### Direct Analytics Functions

```typescript
import { event, trackToolUsage } from '@/lib/analytics';

// Track custom events
event({
  action: 'button_click',
  category: 'engagement',
  label: 'download_button',
  value: 1
});

// Track tool usage
trackToolUsage('json-to-csv');
```

## Files Added/Modified

- `app/components/GoogleAnalytics.tsx` - GA4 script loader
- `lib/analytics.ts` - Analytics utility functions
- `lib/hooks/useAnalytics.ts` - React hook for analytics
- `app/layout.tsx` - Added GoogleAnalytics component
- `env.example` - Environment variable template

## Privacy Considerations

- Analytics only run in production when `NEXT_PUBLIC_GA_ID` is set
- No tracking occurs in development mode without the environment variable
- Consider adding a cookie consent banner for GDPR compliance 
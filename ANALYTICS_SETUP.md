# Google Analytics Setup

This project uses Google Analytics 4 (GA4) for tracking page views automatically.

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

## What Gets Tracked Automatically

- ✅ Page views on all pages
- ✅ User sessions and time on site
- ✅ Traffic sources (Google, direct, social media, etc.)
- ✅ Device and browser information
- ✅ Geographic location
- ✅ User behavior (bounce rate, pages per session)

## Files Added/Modified

- `app/components/GoogleAnalytics.tsx` - GA4 script loader
- `lib/analytics.ts` - Basic analytics utility (optional)
- `app/layout.tsx` - Added GoogleAnalytics component
- `env.example` - Environment variable template

## Privacy Considerations

- Analytics only run when `NEXT_PUBLIC_GA_ID` is set
- No tracking occurs in development mode without the environment variable
- Consider adding a cookie consent banner for GDPR compliance 
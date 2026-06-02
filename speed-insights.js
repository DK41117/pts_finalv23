// Vercel Speed Insights initialization
// This script loads and initializes Vercel Speed Insights for performance monitoring

import { injectSpeedInsights } from 'https://esm.sh/@vercel/speed-insights@1';

// Initialize Speed Insights
// The script will automatically track web vitals and performance metrics
injectSpeedInsights({
  debug: false, // Set to true to enable debug logging in development
  // sampleRate: 1, // Sample rate (1 = 100%, 0.5 = 50%)
  // beforeSend: (event) => event, // Optional middleware to modify events before sending
});

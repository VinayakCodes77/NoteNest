import { Router, type IRouter } from "express";

const router: IRouter = Router();

/**
 * Example route demonstrating Speed Insights integration.
 * Speed Insights requires HTML pages to function - it tracks frontend performance metrics.
 * 
 * This endpoint serves a simple HTML page with Speed Insights enabled.
 * In a production setup, you would integrate this into your actual frontend pages.
 */
router.get("/speed-insights-demo", (_req, res) => {
  // Note: Replace 'YOUR_PROJECT_ID' with your actual Vercel project ID when deploying
  // You can find this in your Vercel project settings or it will be injected automatically
  // when deployed to Vercel with Speed Insights enabled in the dashboard
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Speed Insights Demo</title>
    <script>
        // Speed Insights inline initialization
        // This script initializes the tracking when deployed to Vercel
        window.si = window.si || function () { 
            (window.siq = window.siq || []).push(arguments); 
        };
    </script>
    <script defer src="/_vercel/speed-insights/script.js"></script>
</head>
<body>
    <h1>Vercel Speed Insights Demo</h1>
    <p>This page has Vercel Speed Insights enabled.</p>
    <p>Speed Insights tracks Core Web Vitals and other performance metrics.</p>
    
    <div style="margin-top: 20px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
        <h2>About Speed Insights</h2>
        <ul>
            <li><strong>LCP (Largest Contentful Paint):</strong> Measures loading performance</li>
            <li><strong>FID (First Input Delay):</strong> Measures interactivity</li>
            <li><strong>CLS (Cumulative Layout Shift):</strong> Measures visual stability</li>
            <li><strong>FCP (First Contentful Paint):</strong> Measures time to first content</li>
            <li><strong>TTFB (Time to First Byte):</strong> Measures server response time</li>
        </ul>
    </div>
    
    <div style="margin-top: 20px; padding: 20px; background: #fff3cd; border-radius: 8px;">
        <h3>Note for API Server Usage</h3>
        <p>
            Speed Insights is designed for frontend performance monitoring and requires HTML pages.
            Since this is primarily an API server, Speed Insights will only work on routes that serve HTML.
        </p>
        <p>
            For monitoring API performance, consider using Vercel's Runtime Logs or other APM solutions.
        </p>
        <p>
            <strong>Important:</strong> Speed Insights only collects data when:
        </p>
        <ul>
            <li>The app is deployed to Vercel</li>
            <li>Speed Insights is enabled in the Vercel dashboard</li>
            <li>The page is served with the proper Vercel infrastructure</li>
        </ul>
    </div>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html");
  res.send(html);
});

export default router;

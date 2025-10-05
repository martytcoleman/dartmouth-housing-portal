# Deployment Guide

## Quick Deploy to Vercel

This app is optimized for Vercel deployment:

1. **Push to Git:**
   ```bash
   git add .
   git commit -m "Dartmouth Housing Portal Redesign"
   git push origin main
   ```

2. **Deploy via Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel auto-detects Next.js configuration
   - Click "Deploy"

3. **Live in ~2 minutes!**
   - Your app will be live at `https://your-app.vercel.app`
   - Automatic HTTPS, CDN, and edge caching

## Environment Variables

No environment variables required for this prototype.

## Build Configuration

The project is configured with:
- Framework: Next.js 15.5.4
- Build Command: `npm run build --turbopack`
- Output Directory: `.next` (default)
- Install Command: `npm install`

## Performance

- Static page generation (SSG)
- ~164 KB First Load JS
- 0 external API calls
- Client-side state with localStorage persistence

## Custom Domain

To add a custom domain:
1. Go to Project Settings → Domains
2. Add your domain (e.g., `housing.dartmouth.edu`)
3. Update DNS records as shown
4. SSL certificate auto-provisioned

## Monitoring

View deployment logs and analytics in Vercel dashboard:
- Build logs
- Runtime logs  
- Web Analytics
- Web Vitals (Core Web Vitals metrics)

## CI/CD

Vercel automatically:
- Builds on every push to `main`
- Creates preview deployments for PRs
- Runs type checks and linting
- Optimizes images and assets

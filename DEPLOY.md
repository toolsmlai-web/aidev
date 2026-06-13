# Deployment Guide

## Vercel (Recommended)

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Option 2: GitHub Integration

1. Push code to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Select repository
4. Framework preset: Vite
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy

### Option 3: GitHub Actions (Automated)

1. Add secrets to GitHub repository:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

2. Push to `main` branch triggers auto-deployment

## Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or connect GitHub repo via Netlify dashboard.

## Cloudflare Pages

1. Connect GitHub repo in Cloudflare dashboard
2. Build command: `npm run build`
3. Build output: `dist`

## Custom Domain Setup

1. Add domain in Vercel/Netlify dashboard
2. Update DNS records:
   - Type: CNAME
   - Name: @ or www
   - Value: cname.vercel-dns.com (or provider-specific)
3. Enable HTTPS (auto-SSL)

## Environment Variables

Create `.env.local` for local development:
```
VITE_API_URL=https://api.aidevelop.dev
```

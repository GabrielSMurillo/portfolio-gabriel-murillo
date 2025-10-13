# 🚀 Deployment Guide - Gabriel Murillo Portfolio

Complete guide to deploy your portfolio to Vercel with optimal configuration.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] **Real Content Added**
  - Real project descriptions and images
  - Actual work experience details
  - Your real CV/resume PDF in `/public/docs/`
  - Professional profile photo
  - Real contact information

- [ ] **API Keys Ready**
  - Resend API key (get from [resend.com](https://resend.com))
  - Your actual contact email

- [ ] **Assets Prepared**
  - `og-image.jpg` (1200x630px) for social sharing
  - `profile.jpg` for JSON-LD structured data
  - Favicon files (16x16, 32x32, 192x192, 512x512)
  - `apple-touch-icon.png` (180x180px)

- [ ] **Code Ready**
  - All placeholder text replaced
  - TODOs in code completed
  - Tested locally (`npm run dev`)
  - No console errors in browser
  - Contact form tested

---

## 🌐 Step 1: Create GitHub Repository

### Option A: Using GitHub CLI
```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Gabriel Murillo Portfolio"

# Create and push to GitHub
gh repo create portfolio-gabriel-murillo --public --source=. --remote=origin --push
```

### Option B: Using GitHub Website
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `portfolio-gabriel-murillo`
3. Description: `Personal portfolio showcasing data science and ML projects`
4. Choose **Public**
5. Do **NOT** initialize with README (you already have one)
6. Click **Create repository**

Then push your code:
```bash
git init
git add .
git commit -m "Initial commit: Gabriel Murillo Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio-gabriel-murillo.git
git push -u origin main
```

---

## 🚀 Step 2: Deploy to Vercel

### Method 1: Vercel Dashboard (Recommended)

1. **Create Vercel Account**
   - Go to [vercel.com/signup](https://vercel.com/signup)
   - Sign up with GitHub (recommended)

2. **Import Project**
   - Click **"Add New..."** → **"Project"**
   - Select **"Import Git Repository"**
   - Find `portfolio-gabriel-murillo`
   - Click **"Import"**

3. **Configure Project**
   - **Project Name**: `gabriel-murillo-portfolio` (or your preference)
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

4. **Environment Variables** (CRITICAL!)
   Click **"Environment Variables"** and add:
   
   ```
   RESEND_API_KEY=re_123456789... (your actual Resend API key)
   CONTACT_EMAIL=your@email.com (where you want to receive messages)
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app (update after first deploy)
   ```

5. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes for build to complete
   - Your site will be live at `https://your-project.vercel.app`

6. **Update Site URL**
   - Copy your Vercel URL
   - Go to **Settings** → **Environment Variables**
   - Edit `NEXT_PUBLIC_SITE_URL` to your actual URL
   - Click **"Save"**
   - Redeploy (Deployments → Three dots → Redeploy)

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Set environment variables
vercel env add RESEND_API_KEY
# Paste your Resend API key when prompted

vercel env add CONTACT_EMAIL
# Enter your email when prompted

vercel env add NEXT_PUBLIC_SITE_URL
# Enter your URL (you can update this later)

# Deploy to production
vercel --prod
```

---

## 🔑 Step 3: Get Resend API Key

1. Go to [resend.com](https://resend.com)
2. Sign up for free account
3. Verify your email
4. Go to **API Keys** section
5. Click **"Create API Key"**
6. Name: `Portfolio Contact Form`
7. Copy the API key (starts with `re_...`)
8. Add to Vercel environment variables

**Free Tier Limits:**
- 100 emails/day
- 3,000 emails/month
- Perfect for portfolio contact forms!

---

## 🎨 Step 4: Add Missing Assets

### Create Open Graph Image
```bash
# Create a 1200x630px image for social sharing
# Place it at: public/og-image.jpg
```

**Design tips for OG image:**
- Your name and title prominently displayed
- Professional photo or brand colors
- Tools: Canva, Figma, or Photoshop
- Export as JPG (quality 80-90%)

### Generate Favicons
Use [favicon.io](https://favicon.io/) or [realfavicongenerator.net](https://realfavicongenerator.net/)

Files needed in `/public`:
- `favicon.ico` (32x32)
- `favicon-16x16.png`
- `favicon-32x32.png`
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- `apple-touch-icon.png` (180x180)

### Add Your CV
```bash
# Place your CV/resume PDF at:
public/docs/cv-gabriel-murillo.pdf
```

---

## 🔍 Step 5: SEO Optimization

### Update Production URLs

After deployment, update these files with your actual domain:

**1. Update `.env.local` and Vercel Environment Variables:**
```env
NEXT_PUBLIC_SITE_URL=https://gabrielmurillo.vercel.app
```

**2. Update `public/robots.txt`:**
```txt
Sitemap: https://gabrielmurillo.vercel.app/sitemap.xml
```

**3. Update `public/sitemap.xml`:**
Replace all `http://localhost:3000` with your production URL.

**4. Update `src/app/layout.tsx`:**
The `siteUrl` will automatically use `NEXT_PUBLIC_SITE_URL`.

### Verify SEO Setup

1. **Google Search Console**
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Add your property
   - Verify ownership (Vercel makes this easy)
   - Submit your sitemap: `https://yourdomain.com/sitemap.xml`

2. **Test Rich Results**
   - [Rich Results Test](https://search.google.com/test/rich-results)
   - Paste your URL
   - Verify Person schema appears

3. **Test Open Graph**
   - [OpenGraph.xyz](https://www.opengraph.xyz/)
   - [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
   - [Twitter Card Validator](https://cards-dev.twitter.com/validator)

4. **Lighthouse Audit**
   - Open your site in Chrome
   - DevTools (F12) → Lighthouse tab
   - Run audit
   - Target scores: 90+ for all categories

---

## 📊 Step 6: Analytics & Monitoring

### Vercel Analytics (Recommended)

```bash
npm install @vercel/analytics
```

Update `src/app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Google Analytics (Optional)

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to your site:

```tsx
// src/app/layout.tsx
<head>
  <script async src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`} />
  <script
    dangerouslySetInnerHTML={{
      __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
      `,
    }}
  />
</head>
```

---

## 🎯 Step 7: Custom Domain (Optional)

### Connect Your Domain

1. **Buy a domain** (recommended registrars):
   - Namecheap
   - Google Domains
   - Cloudflare

2. **In Vercel Dashboard**:
   - Go to your project
   - **Settings** → **Domains**
   - Add your domain: `gabrielmurillo.com`
   - Follow DNS configuration instructions

3. **Update Environment Variables**:
   ```env
   NEXT_PUBLIC_SITE_URL=https://gabrielmurillo.com
   ```

4. **Redeploy** to apply changes

---

## 🧪 Step 8: Testing Checklist

After deployment, test:

- [ ] **Homepage loads correctly**
  - All sections visible
  - No console errors
  - Images load properly
  - Animations work

- [ ] **Contact form works**
  - Submit a test message
  - Check email received
  - Error handling works
  - Success message displays

- [ ] **Mobile responsiveness**
  - Test on phone
  - Check navigation
  - Forms are usable

- [ ] **SEO verification**
  - `robots.txt` accessible
  - `sitemap.xml` accessible
  - Meta tags correct in source
  - Social sharing works

- [ ] **Performance**
  - Lighthouse score >90
  - Fast page load
  - No layout shifts

- [ ] **Links work**
  - All internal navigation
  - GitHub profile
  - LinkedIn profile
  - CV download

---

## 🔧 Troubleshooting

### Build Fails on Vercel

**Check build logs:**
- Look for TypeScript errors
- Check for missing dependencies
- Verify environment variables

**Common fixes:**
```bash
# Clear cache and rebuild locally
rm -rf .next node_modules
npm install
npm run build

# If it works locally, push and redeploy
git add .
git commit -m "Fix build issues"
git push
```

### Contact Form Not Working

1. **Verify Resend API Key**
   - Check it's correctly set in Vercel
   - Make sure it starts with `re_`
   - No extra spaces

2. **Check Environment Variables**
   - They're set for Production (not just Preview)
   - Redeploy after adding variables

3. **Test API endpoint**
   ```bash
   curl -X POST https://your-site.vercel.app/api/contact \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@example.com","subject":"Test","message":"Testing"}'
   ```

### SEO Not Working

1. **Check robots.txt**: `yourdomain.com/robots.txt`
2. **Check sitemap**: `yourdomain.com/sitemap.xml`
3. **Verify meta tags**: View page source, search for `<meta`
4. **Wait**: Google can take 1-2 weeks to index new sites

### Images Not Loading

1. **Check file paths** (case-sensitive!)
2. **Verify files exist in `/public`**
3. **Use Next.js Image component** for optimization
4. **Check Vercel logs** for 404 errors

---

## 🚀 Performance Optimization

### Enable Speed Insights

```bash
npm install @vercel/speed-insights
```

```tsx
// src/app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### Image Optimization

- Use WebP format when possible
- Compress images (TinyPNG, Squoosh)
- Use Next.js `<Image>` component
- Add width/height attributes

### Code Splitting

Already done! Next.js handles this automatically.

---

## 📈 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update project details"
git push

# Vercel will automatically rebuild and deploy
# Check progress at: vercel.com/dashboard
```

### Preview Deployments

Every branch and PR gets a preview URL:
- Create branch: `git checkout -b feature/new-project`
- Push: `git push origin feature/new-project`
- Vercel creates preview: `feature-new-project.vercel.app`

---

## ✅ Post-Deployment Tasks

1. **Update LinkedIn**
   - Add portfolio link to profile
   - Post about your new site

2. **Update GitHub Profile**
   - Add website to profile
   - Pin portfolio repository

3. **Share on Social Media**
   - Twitter/X
   - LinkedIn post
   - Relevant communities

4. **Monitor Performance**
   - Check Vercel Analytics weekly
   - Review contact form submissions
   - Monitor Lighthouse scores

5. **Regular Updates**
   - Add new projects as you complete them
   - Update skills section
   - Keep experience current
   - Respond to contact form messages within 24h

---

## 📝 Maintenance Checklist

### Weekly
- [ ] Check for contact form submissions
- [ ] Review Vercel Analytics
- [ ] Test contact form

### Monthly
- [ ] Update dependencies: `npm update`
- [ ] Add new projects if applicable
- [ ] Review and update content
- [ ] Check Lighthouse scores

### Quarterly
- [ ] Major dependency updates: `npm outdated`
- [ ] Review SEO performance (Google Search Console)
- [ ] Refresh screenshots if UI changed
- [ ] Update CV/resume

---

## 🆘 Support Resources

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **Resend Documentation**: [resend.com/docs](https://resend.com/docs)
- **Vercel Discord**: [vercel.com/discord](https://vercel.com/discord)

---

## 🎉 You're Live!

Congratulations! Your portfolio is now deployed and accessible to the world.

**Next steps:**
1. Share your portfolio link
2. Apply to jobs with your new portfolio
3. Keep it updated with latest projects
4. Monitor analytics and engagement

**Your portfolio URL**: `https://your-project.vercel.app`

Good luck with your job search! 🚀

---

*Last updated: January 2024*

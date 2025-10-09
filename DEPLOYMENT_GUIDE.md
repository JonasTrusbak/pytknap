# Complete Deployment Guide - Pytknap

## Overview
This guide will help you deploy your Pytknap website to the internet using Vercel (recommended for Next.js).

---

## Option 1: Deploy with Vercel (Recommended - FREE)

### Why Vercel?
- ✅ Built by the creators of Next.js
- ✅ Free tier (perfect for your site)
- ✅ Automatic HTTPS/SSL
- ✅ Global CDN (fast worldwide)
- ✅ Automatic deployments from Git
- ✅ Easy environment variables setup
- ✅ Zero configuration needed

### Step-by-Step Instructions:

#### 1. Create a GitHub Repository

**a) Create a new repository on GitHub:**
1. Go to https://github.com/new
2. Repository name: `pytknap` (or any name you like)
3. Keep it **Public** or **Private** (your choice)
4. **Don't** initialize with README (you already have one)
5. Click **Create repository**

**b) Connect your local code to GitHub:**

```bash
# Add all your files
git add .

# Commit your changes
git commit -m "$(cat <<'EOF'
Initial Pytknap deployment

Features:
- Multi-language support (Danish, English, German, French, Chinese)
- PYT button with random quotes
- Admin and user roles
- DeepSeek AI chatbot
- Google AdSense integration
- Supabase ready

🤖 Generated with Claude Code

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"

# Add your GitHub repository (replace USERNAME and REPO)
git remote add origin https://github.com/YOUR_USERNAME/pytknap.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username!

#### 2. Deploy to Vercel

**a) Sign up for Vercel:**
1. Go to https://vercel.com/signup
2. Click **Continue with GitHub**
3. Authorize Vercel to access your repositories

**b) Import your project:**
1. On Vercel dashboard, click **Add New...** → **Project**
2. Find your `pytknap` repository
3. Click **Import**

**c) Configure your project:**
1. **Framework Preset:** Next.js (auto-detected)
2. **Root Directory:** `./` (leave as default)
3. **Build Command:** `npm run build` (auto-filled)
4. **Output Directory:** `.next` (auto-filled)

**d) Add Environment Variables:**
Click **Environment Variables** and add:

```
DEEPSEEK_API_KEY=sk-9534beaff4864812b00d2ee84c3cae76
```

**Optional (add later when ready):**
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=ca-pub-your-id-here
```

**e) Deploy:**
1. Click **Deploy**
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://pytknap-xyz.vercel.app`

#### 3. Custom Domain (Optional)

**If you want a custom domain like `pytknap.com`:**

1. Buy a domain from:
   - Namecheap (https://www.namecheap.com)
   - GoDaddy (https://www.godaddy.com)
   - Google Domains (https://domains.google)

2. In Vercel:
   - Go to your project → **Settings** → **Domains**
   - Click **Add**
   - Enter your domain: `pytknap.com`
   - Follow DNS instructions

3. Update DNS records (in your domain registrar):
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. Wait 24-48 hours for DNS propagation
5. Vercel automatically adds free HTTPS!

---

## Option 2: Deploy with Netlify (Alternative)

### Step-by-Step:

1. **Sign up:** https://app.netlify.com/signup
2. **Connect GitHub:** Same as Vercel
3. **Import project:** Choose your repository
4. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Environment variables:** Same as Vercel
6. **Deploy:** Click deploy

---

## Post-Deployment Checklist

### Immediately After Deployment:

- [ ] Test the website at your Vercel URL
- [ ] Try logging in as admin (`admin@pytknap.dk` / `pytmeddet`)
- [ ] Try logging in as user (`user@pytknap.dk` / `pytmeddet`)
- [ ] Test the PYT button
- [ ] Test language switching
- [ ] Test the AI chatbot
- [ ] Check all pages (Home, Admin, Suggestions, Settings, Contact)

### Within 24 Hours:

- [ ] Set up Supabase (follow `SUPABASE_SETUP.md`)
- [ ] Set up Google AdSense (follow `GOOGLE_ADSENSE_SETUP.md`)
- [ ] Add custom domain (if purchased)
- [ ] Test on mobile devices

### Within 1 Week:

- [ ] Add analytics (Google Analytics or Vercel Analytics)
- [ ] Create privacy policy page (required for AdSense)
- [ ] Add terms of service (optional)
- [ ] Set up error monitoring (Sentry)
- [ ] Create backup of database

---

## Environment Variables Explained

### Required for Production:
```bash
# DeepSeek AI - Already set
DEEPSEEK_API_KEY=sk-9534beaff4864812b00d2ee84c3cae76
```

### Optional (add when ready):
```bash
# Supabase - For persistent database
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Google AdSense - For revenue
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=ca-pub-1234567890
```

---

## Continuous Deployment

Once set up on Vercel:

1. Make changes to your code locally
2. Commit: `git add . && git commit -m "Your message"`
3. Push: `git push`
4. Vercel automatically rebuilds and deploys! 🎉

**No manual deployment needed after the first time!**

---

## Troubleshooting

### Build Failed:
- Check Vercel build logs
- Make sure all dependencies are in `package.json`
- Verify environment variables are set

### 404 Errors:
- Check Next.js routing
- Verify all page files exist
- Clear Vercel cache and redeploy

### Environment Variables Not Working:
- Must start with `NEXT_PUBLIC_` for client-side
- Restart build after adding variables
- Check for typos in variable names

### Database Not Working:
- You're using in-memory storage by default
- Set up Supabase for persistent data
- Follow `SUPABASE_SETUP.md`

### Ads Not Showing:
- Normal - AdSense needs approval (1-3 days)
- Ads don't show on localhost
- Check `GOOGLE_ADSENSE_SETUP.md`

---

## Performance Optimization

After deployment:

1. **Enable Vercel Analytics:**
   - Project → **Analytics** → Enable
   - Free tier available

2. **Add Image Optimization:**
   - Use Next.js `<Image>` component
   - Already configured automatically

3. **Monitor Performance:**
   - Use Vercel's built-in monitoring
   - Check Core Web Vitals

---

## Security Checklist

- [ ] `.env.local` is in `.gitignore` (already done)
- [ ] API keys are in environment variables, not code
- [ ] Supabase Row Level Security enabled
- [ ] HTTPS enabled (automatic with Vercel)
- [ ] Rate limiting on API routes (optional)

---

## Costs Breakdown

### FREE Services:
- ✅ Vercel hosting (Free tier: 100GB bandwidth/month)
- ✅ Vercel deployments (Unlimited)
- ✅ GitHub (Free for public repos)
- ✅ Supabase (Free tier: 500MB database)
- ✅ SSL/HTTPS (Included with Vercel)
- ✅ DeepSeek AI (Your API key)

### Paid (Optional):
- Domain name: $10-15/year
- Vercel Pro: $20/month (only if you need more)
- Supabase Pro: $25/month (only if free tier isn't enough)

**Total to start: $0** (or ~$12/year with custom domain)

---

## Next Steps After Deployment

1. **Share your website:**
   - Post on social media
   - Share with friends
   - Add to your portfolio

2. **Monitor performance:**
   - Check Vercel Analytics
   - Monitor AdSense earnings
   - Track user engagement

3. **Iterate and improve:**
   - Add more quotes
   - Improve AI prompts
   - Add new features

4. **Scale when needed:**
   - Upgrade Vercel plan if traffic grows
   - Upgrade Supabase if data grows
   - Add caching for better performance

---

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Supabase Docs:** https://supabase.com/docs
- **Google AdSense Help:** https://support.google.com/adsense

---

## Quick Command Reference

```bash
# Local development
npm run dev

# Build for production (test locally)
npm run build
npm start

# Deploy to Vercel (after initial setup)
git add .
git commit -m "Your update"
git push

# Install Vercel CLI (optional)
npm i -g vercel

# Deploy via CLI
vercel --prod
```

---

## Congratulations! 🎉

Your Pytknap website is now live on the internet!

Remember:
- It works with in-memory storage now
- Set up Supabase for persistent data
- Set up AdSense for revenue
- Your AI chatbot is already working!

**Your website is live and functional right now!** 🚀

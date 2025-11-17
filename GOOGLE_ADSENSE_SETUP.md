# Google AdSense Setup Guide

## Step 1: Create a Google AdSense Account

1. Go to https://www.google.com/adsense
2. Click **Sign Up Now**
3. Enter your website URL: `https://your-pytknap-domain.com`
4. Select your country and accept terms
5. Complete the sign-up process

## Step 2: Add Your Site to AdSense

1. In your AdSense dashboard, click **Sites**
2. Click **Add Site**
3. Enter your domain name
4. Click **Save and Continue**

## Step 3: Get Your Publisher ID

1. In AdSense dashboard, go to **Account** → **Settings**
2. Look for your **Publisher ID** - it looks like: `ca-pub-1234567890123456`
3. Copy this ID

## Step 4: Configure Your App

1. If `.env.local` doesn't exist, copy the example:
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and update your Publisher ID:
   ```env
   NEXT_PUBLIC_GOOGLE_ADSENSE_ID=pub-1234567890123456
   ```
   Note: Use format `pub-1234567890123456` (not `ca-pub-`)

3. Save the file (ad slot IDs will be added in Step 6)
4. Restart your development server: `npm run dev`

## Step 5: Create Ad Units

1. In AdSense dashboard, go to **Ads** → **By ad unit**
2. Click **Display ads**
3. Create three ad units for the right sidebar:
   - **Name:** Pytknap Sidebar Top
   - **Ad size:** Vertical rectangle (300x600) or Responsive
   - Click **Create**
   - Copy the **Ad slot ID** (looks like: `1234567890`)

4. Repeat for two more ad units:
   - **Pytknap Sidebar Middle**
   - **Pytknap Sidebar Bottom**

## Step 6: Update Ad Slots in Environment Variables

Open `.env.local` and add your three ad slot IDs:

```env
NEXT_PUBLIC_ADSENSE_SLOT_1=1234567890
NEXT_PUBLIC_ADSENSE_SLOT_2=0987654321
NEXT_PUBLIC_ADSENSE_SLOT_3=1122334455
```

**Important:**
- Use just the numeric ID (e.g., `1234567890`)
- Don't include quotes or extra characters
- Save the file and restart your dev server

## Step 7: Verify Your Site

1. Deploy your website to production (Vercel, Netlify, etc.)
2. Google will review your site (takes 1-3 days)
3. Once approved, ads will start showing automatically

## Ad Placement Details

**Right Sidebar (Desktop only):**
- Hidden on mobile and tablet (`xl:block` - shows on screens 1280px+)
- Three vertical ad units stacked
- Each in a white card with shadow
- "Advertisement" label above each ad

**Responsive Behavior:**
- Ads only show on extra-large screens (desktop)
- Mobile/tablet users see the button centered without ads
- Provides better mobile experience

## Testing Ads

**Important Notes:**
- Ads won't show in development (localhost)
- You need to deploy to production to see real ads
- During review period, you'll see blank spaces
- After approval, ads appear automatically
- Never click your own ads (against AdSense policy)

## AdSense Policies

Make sure your site complies:
- ✅ Original content
- ✅ Easy navigation
- ✅ Clear privacy policy (add one if needed)
- ✅ No prohibited content
- ✅ Readable text and good UX

## Troubleshooting

### Development Mode Debugging
The app now shows helpful error messages in development mode (localhost):
- **Yellow warning boxes** appear where ads should be if configuration is missing
- Check browser console for detailed AdSense warnings
- These warnings only show in development, not in production

### Ads not showing:
1. **Check environment variables:**
   - Verify `NEXT_PUBLIC_GOOGLE_ADSENSE_ID` is set in `.env.local`
   - Verify all three `NEXT_PUBLIC_ADSENSE_SLOT_*` variables are set
   - Restart dev server after changing `.env.local`: `npm run dev`

2. **Check AdSense account status:**
   - Account must be approved by Google (takes 1-3 days)
   - Site must be added to your AdSense account
   - Check AdSense dashboard for approval status

3. **Production deployment:**
   - Ads won't show on localhost
   - Must deploy to production (Vercel, etc.)
   - Add environment variables to your hosting platform
   - Wait 24-48 hours after first deployment

4. **Browser console:**
   - Open Developer Tools (F12)
   - Check Console tab for AdSense errors
   - Look for 403 errors or script loading issues

### Blank ad spaces:
- **Normal during review period** - Google is crawling your site
- **Account pending approval** - Ads appear after approval
- **Low traffic** - AdSense may not fill all ad slots initially
- **Ad blockers** - Disable to test (but never click your own ads!)

### Configuration errors:
- **"AdSense ID not configured"** - Set `NEXT_PUBLIC_GOOGLE_ADSENSE_ID` in `.env.local`
- **"Ad slot ID not configured"** - Set `NEXT_PUBLIC_ADSENSE_SLOT_1/2/3` in `.env.local`
- **Placeholder IDs warning** - Replace `your_*_ad_slot_id` with real IDs
- Clear browser cache and hard reload (Ctrl+Shift+R / Cmd+Shift+R)

## Revenue Optimization Tips

1. **Traffic:** More visitors = more ad impressions
2. **Placement:** Right sidebar gets good visibility
3. **Content:** Quality content keeps users engaged
4. **Mobile:** Consider adding responsive mobile ads later
5. **Balance:** Don't overwhelm users with too many ads

## Next Steps After Setup

1. Add privacy policy page (required by AdSense)
2. Monitor performance in AdSense dashboard
3. Experiment with ad sizes and placements
4. Consider adding more ad units on other pages
5. Track earnings and optimize

## Additional Resources

- [AdSense Help Center](https://support.google.com/adsense)
- [AdSense Policies](https://support.google.com/adsense/answer/48182)
- [Best Practices](https://support.google.com/adsense/answer/17957)

# Supabase Setup Guide for Pytknap

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign up/login
2. Click "New Project"
3. Fill in:
   - **Project Name:** Pytknap
   - **Database Password:** (choose a strong password and save it)
   - **Region:** Choose closest to your users (e.g., West EU for Denmark)
4. Click "Create new project" and wait for it to initialize (~2 minutes)

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, click the **Settings** icon (gear) in the left sidebar
2. Click **API** under Project Settings
3. You'll see:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key** (under "Project API keys")

## Step 3: Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key_here
   ```
3. Save the file
4. Restart your development server (`npm run dev`)

## Step 4: Set Up the Database

1. In your Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql` from your project
4. Paste it into the SQL editor
5. Click **Run** (or press Ctrl/Cmd + Enter)
6. You should see "Success. No rows returned" - this is correct!

## Step 5: Create User Accounts

You need to create the demo users manually in Supabase Auth:

### Create Admin User:
1. Go to **Authentication** → **Users** in Supabase dashboard
2. Click **Add user** → **Create new user**
3. Fill in:
   - **Email:** admin@pytknap.dk
   - **Password:** pytmeddet
   - **Auto Confirm User:** ✅ (check this box)
4. Click **Create user**
5. **Copy the User UID** that appears in the users list

### Create the Admin Profile:
1. Go back to **SQL Editor**
2. Run this query (replace `USER_UID_HERE` with the actual UID you copied):
   ```sql
   INSERT INTO user_profiles (id, email, role)
   VALUES ('USER_UID_HERE', 'admin@pytknap.dk', 'admin');
   ```

### Create Regular User:
1. Repeat the same process for the regular user:
   - **Email:** user@pytknap.dk
   - **Password:** pytmeddet
2. Copy the User UID
3. Run this query:
   ```sql
   INSERT INTO user_profiles (id, email, role)
   VALUES ('USER_UID_HERE', 'user@pytknap.dk', 'user');
   ```

## Step 6: Test Your Setup

1. Make sure your dev server is running: `npm run dev`
2. Go to http://localhost:3000
3. Try logging in with:
   - **Admin:** admin@pytknap.dk / pytmeddet
   - **User:** user@pytknap.dk / pytmeddet
4. Test adding and deleting quotes

## Step 7: Deploy to Vercel

Once everything works locally:

1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. Push your code to GitHub (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit with Supabase"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. Deploy to Vercel:
   ```bash
   vercel
   ```

4. During setup, Vercel will ask for environment variables:
   - Add `NEXT_PUBLIC_SUPABASE_URL`
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`

5. For production deployment:
   ```bash
   vercel --prod
   ```

## Troubleshooting

### "supabaseUrl is required" error
- Make sure `.env.local` has the correct values
- Restart your dev server after changing `.env.local`

### Login not working
- Check that users exist in Supabase Auth
- Check that user_profiles table has matching entries
- Check browser console for detailed error messages

### Quotes not loading
- Make sure the `quotes` table exists in Supabase
- Check the SQL Editor for any errors
- Verify Row Level Security policies are set correctly

### Can't delete quotes as admin
- Verify the admin user has `role = 'admin'` in user_profiles table
- Check the RLS policy in Supabase

## Notes

- The `.env.local` file is already in `.gitignore` so your keys won't be committed to Git
- When deploying to Vercel, set the environment variables in the Vercel dashboard
- You can add more quotes directly in Supabase by going to **Table Editor** → **quotes**

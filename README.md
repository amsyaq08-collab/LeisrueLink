# LeisureLink Starter

A responsive discovery/booking prototype built with Next.js, TypeScript and Supabase.

## 1. Run locally
Install Node.js (LTS), unzip this folder, open terminal inside the project and run:

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 2. Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy Project URL and anon/public key from Project Settings > API.
4. Create `.env.local` based on `.env.example` and fill values.
5. Restart dev server after editing env.

If Supabase isn't configured, homepage displays demo cards. Booking is a UI preview only.

## 3. GitHub
Create a new GitHub repository called `leisurelink`.
From terminal in project directory:

```bash
git init
git add .
git commit -m "Initial LeisureLink prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/leisurelink.git
git push -u origin main
```

## 4. Vercel deployment
1. Sign in at Vercel and import the GitHub repo.
2. Add these Environment Variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy.

## Notes
- This is an MVP starter, not a production payment integration.
- Add Supabase Auth and payment provider integration before launching real bookings.
- Never expose Supabase service-role key in frontend or GitHub.

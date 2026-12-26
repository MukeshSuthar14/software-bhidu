# software.bhidu

Backend tips in reels and shorts — **Backend made simple**.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
3. To change the logo, replace `src/assets/logo.png` (hero, About page, share image), `src/assets/logo-avatar.png` (header), `public/logo.png` (search engines), and `src/app/icon.png` and `src/app/apple-icon.png` (browser tab and home screen).
4. Start the dev server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

> If `YOUTUBE_API_KEY` is missing or the YouTube API fails, the site automatically falls back to sample data.

## How to Get a YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (or select an existing one).
3. Enable **YouTube Data API v3** under **APIs & Services → Library**.
4. Go to **APIs & Services → Credentials → Create Credentials → API Key**.
5. (Recommended) Restrict the key to **YouTube Data API v3**.
6. Paste the key into `YOUTUBE_API_KEY` in `.env.local`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add these Environment Variables in **Project Settings → Environment Variables**:
   - `YOUTUBE_API_KEY` — your YouTube Data API v3 key (server-only)
   - `YOUTUBE_HANDLE` — `@software_bhidu`
   - `NEXT_PUBLIC_SITE_URL` — `https://software-bhidu.vercel.app`
   - `GOOGLE_SITE_VERIFICATION` — the `content` value of the Search Console HTML tag
   - `NEXT_PUBLIC_INSTAGRAM_URL` — `https://instagram.com/software.bhidu`
   - `NEXT_PUBLIC_YOUTUBE_URL` — `https://youtube.com/@software_bhidu`
4. Deploy.

# Kaufman County Living

The ultimate guide to Kaufman County, Texas — built for people considering a move to the area. Auto-updates every 2 days with the latest local news.

## Tech Stack

- **[Eleventy (11ty)](https://www.11ty.dev/)** — Static site generator
- **Custom CSS** — No framework dependencies, fast load times
- **RSS Parser** — Fetches local news at build time from Google News
- **GitHub Actions** — Scheduled cron to trigger Netlify rebuilds
- **Netlify** — Hosting and CDN

## Site Sections

| Page | URL |
|------|-----|
| Home | `/` |
| News | `/news/` |
| Neighborhoods | `/neighborhoods/` |
| Schools | `/schools/` |
| Real Estate | `/real-estate/` |
| Cost of Living | `/cost-of-living/` |
| Things To Do | `/things-to-do/` |
| Commute Guide | `/commute/` |
| FAQ | `/faq/` |

---

## Quick Setup

### 1. Install dependencies
```bash
cd kaufman-county-living
npm install
```

### 2. Run locally
```bash
npm start
# Visit http://localhost:8080
```

### 3. Build for production
```bash
npm run build
# Output in _site/
```

---

## Deploying to Netlify via GitHub

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Kaufman County Living"
git remote add origin https://github.com/mtrimble/kaufman-county-living.git
git push -u origin main
```

### Step 2: Connect to Netlify
1. Log in to [netlify.com](https://netlify.com)
2. Click **"Add new site" → "Import an existing project"**
3. Connect your GitHub account
4. Select the `kaufman-county-living` repository
5. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `_site`
6. Click **"Deploy site"**

### Step 3: Set Up Auto-Rebuild (Every 2 Days)
1. In Netlify dashboard → **Site settings → Build & deploy → Build hooks**
2. Click **"Add build hook"** → Name it "GitHub Actions Cron"
3. Copy the generated webhook URL (looks like `https://api.netlify.com/build_hooks/XXXXXXXXXX`)
4. In your GitHub repo → **Settings → Secrets and variables → Actions**
5. Click **"New repository secret"**:
   - Name: `NETLIFY_BUILD_HOOK_URL`
   - Value: paste the Netlify webhook URL
6. Done! GitHub Actions will trigger a rebuild every 2 days automatically.

---

## Adding Your AdSense Code

Replace the placeholder publisher ID and slot IDs in two files:

### File 1: `src/_includes/base.njk` (line ~27)
```html
<!-- Change this line: -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXXX" ...>
<!-- To your real ID: -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_REAL_ID" ...>
```

### File 2: `src/_includes/ad-unit.njk`
Replace all instances of `ca-pub-XXXXXXXXXXXXXXXXX` with your real publisher ID.

Replace the slot IDs:
- `1111111111` → Your leaderboard slot ID
- `2222222222` → Your sidebar slot ID  
- `3333333333` → Your rectangle slot ID

### File 3: `src/_data/site.js`
```js
adsenseId: "ca-pub-YOUR_REAL_ID",
```

---

## Customizing the Site

### Change the site name/URL
Edit `src/_data/site.js`

### Update neighborhood data
Edit `src/_data/neighborhoods.js`

### Update school data
Edit `src/_data/schools.js`

### Update real estate data
Edit `src/_data/realEstate.js`

### Add/change news sources
Edit the `RSS_FEEDS` array in `src/_data/news.js`

### Change colors/fonts
Edit `src/assets/css/styles.css` — CSS variables are at the top in `:root {}`

---

## How the Auto-Update Works

1. **GitHub Actions** runs `.github/workflows/scheduled-build.yml` every 2 days
2. The workflow calls your **Netlify build hook** via HTTP POST
3. Netlify triggers a new build, running `npm run build`
4. During the build, `src/_data/news.js` fetches fresh RSS feeds from Google News
5. The static site is rebuilt with current news and deployed

You can also manually trigger a rebuild anytime from GitHub → **Actions → Scheduled Site Rebuild → Run workflow**.

---

## News Sources

The site aggregates from these Google News RSS feeds (configured in `src/_data/news.js`):
- Kaufman County Texas
- Forney Texas
- Forney ISD Texas
- Kaufman ISD Texas
- Terrell Texas
- Heath Texas
- Forney Texas real estate

Add more by appending to the `RSS_FEEDS` array with any `news.google.com/rss/search` URL.

---

## Project Structure

```
kaufman-county-living/
├── .github/workflows/scheduled-build.yml  ← Auto-rebuild cron
├── src/
│   ├── _data/
│   │   ├── site.js           ← Site config
│   │   ├── news.js           ← RSS feed fetcher
│   │   ├── neighborhoods.js  ← Community data
│   │   ├── schools.js        ← School district data
│   │   └── realEstate.js     ← Real estate data
│   ├── _includes/
│   │   ├── base.njk          ← HTML wrapper, head, scripts
│   │   ├── header.njk        ← Navigation
│   │   ├── footer.njk        ← Footer
│   │   └── ad-unit.njk       ← AdSense placements
│   ├── assets/css/styles.css ← All styles
│   ├── index.njk             ← Homepage
│   ├── news.njk              ← News page
│   ├── neighborhoods.njk     ← Neighborhood guide
│   ├── schools.njk           ← School districts
│   ├── real-estate.njk       ← Real estate market
│   ├── cost-of-living.njk    ← Cost of living
│   ├── things-to-do.njk      ← Activities & events
│   ├── commute.njk           ← Commute guide
│   └── faq.njk               ← FAQ
├── .eleventy.js              ← Eleventy config
├── netlify.toml              ← Netlify build config
├── package.json
└── .gitignore
```

---

Built with ❤️ for Kaufman County, Texas.

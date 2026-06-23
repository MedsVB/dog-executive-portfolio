# Albie — Executive Portfolio

A satirical executive portfolio website for Albie, presented like a Fortune 500 leadership bio — polished, corporate, and affectionately absurd.

**Live source repo:** [github.com/MedsVB/dog-executive-portfolio](https://github.com/MedsVB/dog-executive-portfolio)

## Features

- Single-page React site with executive résumé structure
- All content editable from one config file (`src/data/dogProfile.ts`)
- Local hero image served from `public/`
- Navy, white, and gold design system
- Fully responsive layout

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4

## Project Structure

```
dog-executive-portfolio/
├── public/
│   └── Albie-headshot.png    # Local image (served at /Albie-headshot.png)
├── src/
│   ├── data/
│   │   └── dogProfile.ts     # Edit dog details & site content here
│   ├── components/           # Page sections
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css             # Theme colors & utilities
├── index.html
├── package.json
└── vite.config.ts
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

## Install Dependencies

From the project root:

```bash
cd /Users/will/projects/dog-executive-portfolio
npm install
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```

Static output is written to `dist/`.

Preview the production build locally:

```bash
npm run preview
```

## Customize Content

Edit `src/data/dogProfile.ts` to update Albie's name, bio, experience, projects, contact links, and photo path.

### Replace the photo

1. Add your image to `public/` (e.g. `public/Albie-headshot.png`)
2. Set `photo.src` in `dogProfile.ts`:

```ts
photo: {
  src: '/Albie-headshot.png',
  alt: 'Albie — professional headshot, executive portrait',
  caption: 'Albert Barnett 2026',
},
```

Files in `public/` are copied as-is to the site root, so `/Albie-headshot.png` works in both dev and production.

## Deployment

This project builds to a static site and can be deployed to **Netlify**, **Vercel**, **Cloudflare Pages**, or similar:

1. Run `npm run build`
2. Deploy the `dist/` folder

### GitHub Pages (optional)

If deploying to `https://medsvb.github.io/dog-executive-portfolio/`, add a `base` path in `vite.config.ts`:

```ts
export default defineConfig({
  base: '/dog-executive-portfolio/',
  plugins: [react(), tailwindcss()],
});
```

Then rebuild and deploy `dist/`.

## Push to GitHub

Git is already initialized in this project. To connect and push to GitHub:

```bash
cd /Users/will/projects/dog-executive-portfolio

# Stage all files
git add .

# Commit your changes
git commit -m "Prepare project for GitHub"

# Add your GitHub remote (skip if already added)
git remote add origin https://github.com/MedsVB/dog-executive-portfolio.git

# Push to GitHub
git push -u origin main
```

If the GitHub repository does not exist yet, create it first:

```bash
gh auth login
gh repo create dog-executive-portfolio --public --source=. --remote=origin --push
```

Or create an empty repository named `dog-executive-portfolio` at [github.com/new](https://github.com/new), then run the `git remote add` and `git push` commands above.

## License

Private project — all tail wags reserved.

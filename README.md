# Dog Executive Portfolio

A polished, satirical executive portfolio website for your dog — Fortune 500 bio meets puppy résumé.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to preview.

## Customize Your Dog

**All content lives in one file:** `src/data/dogProfile.ts`

Edit name, breed, age, location, photo, contact info, experience, projects, testimonials, and more. Search for `[DOG NAME]` and other placeholders to find fields to update.

### Replace the photo

1. Add your dog's image to `public/` (e.g. `public/my-dog.jpg`)
2. Update `dogProfile.photo.src` to `"/my-dog.jpg"`

## Deploy

Build a static site for any host (Netlify, Vercel, GitHub Pages):

```bash
npm run build
```

Output is in `dist/`.

## GitHub Repository

Create the source repository and push this project:

```bash
# One-time: authenticate with GitHub
gh auth login

# Create repo and push (from project root)
gh repo create dog-executive-portfolio --public --source=. --remote=origin --push
```

Your repository URL will be:

**https://github.com/YOUR_USERNAME/dog-executive-portfolio**

Then update `YOUR_USERNAME` in:

- `src/data/dogProfile.ts` → `sourceRepo`
- `package.json` → `repository.url`

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Fully responsive, accessible semantic HTML

## Project Structure

```
src/
  data/dogProfile.ts    ← Edit this file
  components/           ← Section components
  App.tsx               ← Page layout
  index.css             ← Theme & utilities
```

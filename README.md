# Bijith K M — Personal Portfolio

A clean, modern black-and-white personal portfolio built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

## Highlights
- Single source of truth for all content in `src/data/portfolio.ts`
- Monochrome theme with persistent dark & light mode toggle and brand-colored tech icons
- Clean URL navigation (clicking navbar links smoothly scrolls without leaving `#hash` in the URL on refresh)
- Active-section nav highlighting, interactive Skills category filters, custom minimal SVG project artwork, and one-click Copy Email
- Full project media gallery supporting **images (PNG/JPG/WebP/GIF)** and **videos (MP4/WebM)** with carousel controls and a fullscreen lightbox preview
- Responsive, mobile-first, keyboard accessible, and respects `prefers-reduced-motion`

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

### Build for Production
```bash
npm run build
npm run preview
```

## Adding Project Media (Images, GIFs, Videos)
1. Copy your files into `public/projects/` (e.g., `episodic-1.png`, `episodic-demo.mp4`).
2. Inside `src/data/portfolio.ts`, add a `media` array to the project:
   ```ts
   media: [
     { type: 'image', src: '/projects/episodic-1.png', alt: 'Episodic home screen', caption: 'Discovery feed' },
     { type: 'video', src: '/projects/episodic-demo.mp4', alt: 'Episodic demo video', poster: '/projects/episodic-1.png' },
   ],
   ```
   Multiple files automatically display carousel arrows and dot indicators; clicking an image or the expand button opens a fullscreen lightbox.

## Adding Your Resume PDF
1. Export your resume to `public/resume/Bijith_Resume.pdf`.
2. Set `resumeUrl: '/resume/Bijith_Resume.pdf'` in `src/data/portfolio.ts` to reveal the **Download Resume** button.

## Deploy Free on Vercel
1. Push this folder to GitHub (`*.docx` files are already ignored in `.gitignore`).
2. Import the repository at [vercel.com](https://vercel.com) → **Add New → Project**.
3. Click **Deploy** (Vite auto-detects `npm run build` → `dist`).

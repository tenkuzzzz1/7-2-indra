# Memoria · 7-2 — Class Memories Website

A warm, editorial-yearbook style class website built with **React + Vite**.
27 students (16 boys, 11 girls), 1 teacher, gallery, about — all on a single
smooth-scrolling page.

## Stack

- React 18 (functional components + hooks)
- Vite 5 (dev server + build)
- Plain CSS per component (no preprocessors, no Tailwind)
- Google Fonts: Fraunces · Plus Jakarta Sans · Caveat
- Placeholder images: pravatar.cc (avatars) and picsum.photos (gallery)

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data
    │   └── students.js          ← edit this to replace names + photos
    └── components
        ├── Navbar.jsx / .css
        ├── Home.jsx / .css
        ├── Students.jsx / .css
        ├── StudentCard.jsx / .css
        ├── Teacher.jsx / .css
        ├── Gallery.jsx / .css
        ├── About.jsx / .css
        └── Footer.jsx / .css
```

## Running it in Visual Studio Code — step by step

### 1. Install Node.js (one-time)

You need Node 18 or newer.

- Download from https://nodejs.org/ (pick the **LTS** installer).
- After install, open a new terminal and check:
  ```bash
  node -v
  npm -v
  ```
  Both should print version numbers.

### 2. Open the project in VS Code

- Launch **Visual Studio Code**.
- `File → Open Folder…` and select this folder (`7-2 taniltsuulga`).
- Recommended extensions (optional but nice):
  - **ES7+ React/Redux/React-Native snippets**
  - **Prettier — Code formatter**
  - **Auto Rename Tag**

### 3. Open the integrated terminal

- Press `` Ctrl + ` `` (backtick) — or `View → Terminal`.
- The terminal opens at the project folder.

### 4. Install dependencies

```bash
npm install
```

This downloads React, Vite, and the Vite React plugin into a `node_modules`
folder. Run it once after cloning, and again whenever `package.json` changes.

### 5. Start the dev server

```bash
npm run dev
```

You should see something like:

```
  VITE v5.x  ready in 480 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

The page should also open automatically in your browser. If not, click the
`Local` link or open http://localhost:5173 manually.

Edit any file under `src/` — the page hot-reloads instantly.

To stop the server: focus the terminal and press `Ctrl + C`.

### 6. Build for production (optional)

```bash
npm run build
```

This produces a static `dist/` folder you can upload anywhere
(Netlify, Vercel, GitHub Pages, your school’s server, …).

To preview the built version locally:
```bash
npm run preview
```

## How to replace the dummy content

### Student names + photos

Open **`src/data/students.js`**. Change `name`, and swap the `image` URL
to either:

- a remote URL (`https://...`), or
- a local file under `public/`, e.g. `image: '/students/01.jpg'`
  (then drop your photos into `public/students/`).

The `gender` field is `'boy'` or `'girl'` and drives the filter.

### Teacher

In the same file, edit the `teacher` object — `name`, `title`, `bio`, etc.

### Gallery photos

Also in `src/data/students.js`, the `galleryImages` object has four arrays
of 4 photos each. Replace the URLs the same way.

### Class title / hero text

The visible text on the home section lives in
**`src/components/Home.jsx`** — search for "Our Class Memories" and the
welcome paragraph and edit them inline.

### Colors, fonts, paper texture

All design tokens are CSS variables at the top of **`src/index.css`**
(`--terracotta`, `--paper`, `--display`, …). Tweak them there to retone
the whole site.

## Notes

- The site is a **single-page app**: nav links smooth-scroll to sections.
  If you’d rather have separate URL routes, add `react-router-dom` and
  wrap each section in a `<Route>`.
- All animations respect `prefers-reduced-motion`.
- Layout is fully responsive — try resizing the window or opening on a phone.

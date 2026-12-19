# Shubham — 3D Developer Portfolio (Ultra Text)

React + TypeScript + Vite (frontend only; the contact form posts directly to Web3Forms).
The hero is rendered with the real
[Ultra Text](https://github.com/camilleroux/ultra-text) library (`ultra-text@1.6.0`, Three.js `0.187.0`).

## How the 3D text works (and its honest limits)
- Ultra Text turns HTML/CSS text into GPU-rendered SDF glyphs inside a Three.js scene using `WebGPURenderer`.
  Three uses WebGPU when available and **falls back to WebGL2 automatically**. A small badge in the hero shows the backend actually in use.
- If the 3D scene cannot start at all, the page shows a plain HTML/CSS heading labelled "CSS fallback".
- Ultra Text draws **flat** glyphs. Depth is built by stacking 6–11 identical Text layers along Z (dark violet at the back, lit face at the front). The face lighting is a TSL `fill` shader driven by the pointer. It simulates extrusion; it is not extruded geometry.
- Workaround to keep: every Text instance in the hero uses the same font style and `extraGlyphs` (A–Z and `.`), because mixing font styles made glyph atlases corrupt each other on the WebGL2 path. If you change the hero font or text, keep these consistent (`GLYPHS` in `UltraTextScene.tsx`).
- The hero also contains plain Three.js 3D set dressing (lit torus-knot, wireframe polyhedron + ring, drifting shards) in the same scene/renderer as the Ultra Text, with pointer parallax and scroll motion. Counts are reduced on small screens; everything is disposed on teardown.
- A small `cd ./section` terminal chip (`SectionTraveller`) slides left→right as you move down the page and back right→left going up. Active section is tracked by scroll position (`useActiveSection`), shared with the nav highlight.
- `TechnologyCube` is one persistent app-level Three.js cube (own small canvas, plain WebGL, separate from the Ultra Text renderer). It sits left/right per section (home L, about R, skills L, projects R, experience L, contact R), slides as the next section enters, spins with scroll, and renders behind page content so it never covers text. Simplified on low-power devices; static pose with reduced motion.
- Reduced motion: no idle/pointer animation; scrolling still updates a static render.
- The hero render loop runs only while the hero is on screen.
- "Always building" uses a CSS ambient background and DOM chips. A second Ultra Text scene (floating 3D labels on its own renderer) rendered blank in testing, so it was removed rather than shipped broken. Extending the hero's single renderer is the suggested way to add it back.
- **Verification status:** the WebGL2 path was verified in headless Chromium. The WebGPU path follows the documented API but must be checked on a real GPU.

## Quick start
```bash
npm install
# put your key in client/.env:  VITE_WEB3FORMS_KEY=your_key
npm run dev      # http://localhost:5173
```
Node 18+.

## Personalise (one file)
Edit `client/src/data/portfolio.ts`: name, copy, skills, projects, timeline, stats and `social` links.
- Empty strings / `null` mean "not provided": links are hidden or disabled ("soon"), stats show "—".
- Photo: `client/public/profile.jpg` (portrait, about 4:5), shown unaltered; a monogram appears if missing.
- Thumbnails: `thumbnail: '/projects/name.jpg'` (file in `client/public/projects/`), otherwise a generated placeholder.
- Replace `https://your-site.vercel.app` in `client/index.html`, `public/robots.txt`, `public/sitemap.xml`. Add an `og.png` (1200×630) for platforms that ignore SVG previews.

## Contact form
Submits straight from the browser to Web3Forms (`VITE_WEB3FORMS_KEY`). Spam: hidden honeypot, minimum fill time (2.5 s), max 3 links. Bots get a fake success and nothing is sent. Without the key the form shows a friendly error.

## Build
```bash
npm run build   # -> client/dist
```

## Deploy (Vercel)
Root Directory `client`, build `npm run build`, output `dist`. Add environment variable `VITE_WEB3FORMS_KEY`, then redeploy.

## Testing checklist
- [ ] `npm run build` passes.
- [ ] Hero shows 3D text; badge reads WebGPU or WebGL2 as appropriate.
- [ ] Cursor moves light and camera; scroll rotates and pushes the camera, then fades the hero.
- [ ] OS "reduce motion": no idle animation, smooth scroll or custom cursor.
- [ ] Widths 360/390/768/1024/1440/1920: no horizontal scroll; mobile menu works, Esc closes it.
- [ ] Keyboard: skip link, nav, form and project links reachable with visible focus.
- [ ] Contact: client errors, success email arrives.
- [ ] No console errors; every configured link opens.
- [ ] Lighthouse (mobile): performance, accessibility, SEO.

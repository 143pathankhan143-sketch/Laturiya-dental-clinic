# Laturiya Dental Care — Website

3D-look website for **Laturiya Dental Care, Latur** (Dr. Rahul Laturiya, M.D.S. &
Dr. Shilpa Laturiya, B.D.S.), built with **React + TypeScript** — no external
animation library.

## Hero: Apple-style image sequence (not video, not a 3D overview)

- The hero is a **sticky 300vh** section. Scrolling scrubs a pre-generated
  **180-frame image sequence** drawn procedurally with Canvas 2D
  (`src/hero/drawToothFrame.ts`): a premium tooth that materialises, rotates
  (simulated Y-rotation), grows and glows, ending front-facing with a light sweep.
- Two separate frame sets at exact sizes:
  - Desktop **1280×720** · Mobile **720×1280** (`FRAME_SETS`)
- Scroll progress → frame index with **lerp smoothing**; frames near the
  playhead are pre-decoded into a small bitmap cache, far frames are evicted
  to keep mobile memory low.
- A **loader** shows generation progress until frames are ready.
- `prefers-reduced-motion` is respected: a single settled frame, no scrubbing,
  no typewriter animation, no scroll-reveal/fade animations.
- The hero's last word rotates with a typewriter effect
  (*Reality. → Confidence. → Radiance. → Health.* — types, pauses, erases,
  types the next word) inside the headline *"Your Dream Smile is ___"*.
  A dark gradient overlay carries the H1, subtitle and **Book Appointment** CTA.

### Replacing procedural frames with real frames later

Everything downstream only needs ordered frame `Blob[]` + a size config.
Swap `generateProceduralFrames` in **`src/hooks/useFrameSequence.ts`** for a
loader that fetches your real frame files (instructions are in that file) —
no other file needs to change.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Content sources

- Clinic photos (repo root) — cleaned copies live in `public/images/`
  (`logo.png` is the circular logo cropped from the Instagram screenshot).
- Business facts: phone/WhatsApp +91 73500 48499 · 4.9★ / 788 Google reviews ·
  1st Floor, Rathi Town Center, MG Road, opposite Ambedkar Park, near HDFC Bank,
  Sawe Wadi, Latur 413512 · Mon–Sat 10:30 AM–6:00 PM, Sunday closed.
- Appointment form opens WhatsApp with the patient's details pre-filled —
  no backend, nothing is stored on the page.

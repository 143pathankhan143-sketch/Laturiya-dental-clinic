# Laturiya Dental Care — Website

Website for **Laturiya Dental Care, Latur** (Dr. Rahul Laturiya, M.D.S. &
Dr. Shilpa Laturiya, B.D.S.), built with **React + TypeScript** — no external
animation library.

## Hero

Full-screen hero with a single AI-generated premium tooth photograph
(`public/images/hero-tooth.jpg`) fitted as the background — tooth on the
right, clean dark space on the left — under a dark gradient overlay carrying
the H1, subtitle and **Book Appointment** CTA.

The last word of the headline rotates with a typewriter effect
(*Reality. → Confidence. → Radiance. → Health.* — types, pauses, erases,
types the next word). `prefers-reduced-motion` is respected: the rotating
word stays static and no entrance/fade animations play.

To use a different hero photo later, just replace `public/images/hero-tooth.jpg`.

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
- Header: logo + name on the left, three-line menu in the top corner.
  The official WhatsApp logo appears in the appointment section.
- Appointment form opens WhatsApp with the patient's details pre-filled —
  no backend, nothing is stored on the page.

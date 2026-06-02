# SOLACE — The Art of Relaxation

A serene, high-end editorial spa & wellness website. Built with Next.js 14 (App
Router), TypeScript, Tailwind, React Three Fiber, Framer Motion, GSAP-ready
scroll, Lenis smooth scroll, and an Anthropic-powered concierge (chat + voice).

> Mood: calm, editorial, "the art of relaxation." Warm ivory/cocoa/sage palette,
> Cormorant Garamond display serif + Jost sans, slow elegant motion and subtle 3D.

---

## Quick start

```bash
npm install
cp .env.example .env.local      # then add your keys (see below)
npm run dev                     # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm run start
```

Useful scripts: `npm run lint`, `npm run typecheck`.

---

## Environment variables

Create `.env.local` (copied from `.env.example`):

| Key | Required for | Notes |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Chat + voice concierge | Server-side only. Get it at [console.anthropic.com](https://console.anthropic.com/). Without it the chat falls back to a friendly "resting" message. |
| `ANTHROPIC_MODEL` | (optional) | Defaults to `claude-sonnet-4-6`. |

Going-live extras (placeholders, commented in `.env.example`): `SUPABASE_*`,
`VAPI_API_KEY`, `RETELL_API_KEY`, `OPENAI_API_KEY`.

---

## What's inside

### Pages (9)
`/` Home (3D hero) · `/about` · `/services` · `/experiences` · `/pricing`
(membership toggle) · `/gallery` (lightbox) · `/journal` + `/journal/[slug]` ·
`/contact` (form + map) · `/book` (multi-step booking).

### 1) Booking system
- Multi-step flow: **service → therapist (optional) → date & time → details →
  confirm**, with a calendar and live availability.
- API at [`/api/bookings`](src/app/api/bookings/route.ts). Dev store persists to
  `data/bookings.json` ([`src/lib/bookingStore.ts`](src/lib/bookingStore.ts)).
- Already-booked slots are blocked (`GET /api/bookings?date=&therapist=`).
- Confirmation screen + **stubbed** email (logs to server console).
- Swap marker: `// TODO: connect Supabase/DB or Cal.com` in `bookingStore.ts`.

### 2) Chat concierge
- Floating widget on every page ([`ChatWidget`](src/components/chat/ChatWidget.tsx)),
  typing indicator + history, palette-matched.
- Wired to [`/api/chat`](src/app/api/chat/route.ts) → Anthropic
  (`claude-sonnet-4-6`) with a warm SOLACE concierge system prompt
  ([`conciergePrompt.ts`](src/lib/conciergePrompt.ts)). Reads `ANTHROPIC_API_KEY`.

### 3) Voice concierge (demo)
- "Call" button in the chat header opens the
  [`VoiceAgent`](src/components/voice/VoiceAgent.tsx) — an animated orb that pulses
  while listening/speaking.
- Uses the **Web Speech API** (browser `SpeechSynthesis` + `SpeechRecognition`),
  routed through the same `/api/chat` brain. Zero cost, no extra keys.
- Architected behind a `voiceProvider` config
  ([`src/lib/voiceProvider.ts`](src/lib/voiceProvider.ts)) with a
  `// TODO: swap to Vapi / Retell / OpenAI Realtime for production voice` marker.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, smooth scroll, navbar/footer, chat widget
│   ├── globals.css           # warm palette tokens + base styles
│   ├── page.tsx              # Home
│   ├── about|services|experiences|pricing|gallery|contact|book/page.tsx
│   ├── journal/page.tsx + journal/[slug]/page.tsx
│   └── api/chat/route.ts + api/bookings/route.ts
├── components/
│   ├── layout/   (Navbar, Footer, SmoothScroll)
│   ├── ui/       (button, input, textarea, label, switch — shadcn-style)
│   ├── motion/   (Reveal, Stagger, WordReveal)
│   ├── three/    (HeroScene — R3F floating stones + oil surface)
│   ├── sections/ (Hero, ServiceCard, TiltCard, CTABand, Pricing, Gallery, …)
│   ├── booking/  (BookingFlow, Calendar)
│   ├── chat/     (ChatWidget)
│   └── voice/    (VoiceAgent, VoiceOrb)
├── hooks/        (useConcierge — shared chat brain)
├── lib/          (constants, types, utils, bookingStore, voiceProvider, prompt)
└── types/        (speech.d.ts — Web Speech typings)
```

Design tokens live in [`globals.css`](src/app/globals.css) and
[`tailwind.config.ts`](tailwind.config.ts): `ivory beige taupe cocoa sage clay`
plus shadcn semantic tokens (all warm-mapped, with a `.dark` cocoa variant).

---

## Make it live — checklist

To take the demo features to production:

1. **Chat + voice brain** — add `ANTHROPIC_API_KEY` to your host's env. That's all
   the text chat needs. (Voice already works in-browser via Web Speech.)
2. **Bookings → real DB** — in [`src/lib/bookingStore.ts`](src/lib/bookingStore.ts),
   replace the JSON read/write helpers with Supabase (or Cal.com). Keep the
   `getBookings / getTakenSlots / isSlotTaken / createBooking` signatures and the
   rest of the app is unchanged.
3. **Confirmation emails** — implement `sendConfirmationEmail()` in the same file
   with Resend / Postmark / SES (replace the `console.log`).
4. **Production voice (custom voice)** — pick a provider in
   [`src/lib/voiceProvider.ts`](src/lib/voiceProvider.ts), implement its client
   behind the `VoiceAgent` surface, set `ACTIVE_VOICE_PROVIDER`, and add its key.
5. **Contact form** — currently simulated; point
   [`ContactForm`](src/components/sections/ContactForm.tsx) at an API route + email
   provider.
6. **Images** — swap the Unsplash placeholders (referenced in
   [`src/lib/constants.ts`](src/lib/constants.ts)) for your own photography; add
   hostnames to `images.remotePatterns` in `next.config.mjs`.

---

## Notes
- Fully typed (`strict`, no `any`), accessible markup, reduced-motion respected.
- 3D hero is client-only (`dynamic(..., { ssr: false })`) and self-lit (no network
  HDR), so it never blocks SSR or the build.

# twofivesix — Design System

> The single source of truth for the twofivesix visual and verbal identity.
> Use it for web pages, social posts, decks, and customer communications.
>
> **Code source of truth:** `data/tokens.js` (colors, fonts, motion). When code and
> this doc disagree, the code wins: update this doc to match.
> **Live reference:** run the site and visit [`/style-guide`](http://localhost:3000/style-guide).

---

## 1. Brand foundation

**twofivesix** is a design + engineering studio in Kampala, Uganda, building
world-class websites for ambitious businesses.

- **Positioning:** *Bank-grade engineering meets working-artist sensibility.*
- **Promise:** Websites *designed to compete globally, built for how Uganda actually works.*
- **Proof:** Built by a former AVP Software Developer ($7T in assets) and a working
  artist; founding member of Afropocene StudioLab. 40+ projects shipped since 2021.
- **Identity:** A rare designer–engineer hybrid. "Every checkout is treated like it's
  moving real money, because it is. Every page is treated like it's an exhibition,
  because it should be."

The whole identity lives in the tension between two disciplines: **precision**
(banking, reliability, the boring details done right) and **beauty** (typography,
rhythm, restraint as the product). Every design decision should honor both.

---

## 2. Logo & mark

| Asset | What it is | File |
|---|---|---|
| Wordmark | `twofivesix`, set in **Tiny5** (pixel font), animated in character-by-character | `components/pageContent/home/PixelMark.js` |
| Favicon / glyph | Solid circle filled neon `#11ff1c` | `public/favicon.svg` |
| Social card | OG image, soft pink→cyan gradient | `public/og-image.png` |

**Rules**
- The wordmark is always lowercase: `twofivesix`. Never "Two Fifty Six", "256", or "TFS" in customer-facing copy.
- Clear space: keep at least one cap-height of empty space on all sides.
- Mark color: neon `#11ff1c` on dark/photographic backgrounds; forest `#1E3A2F` or `#1A1A1A` on white. Don't place neon wordmark on white (fails contrast).
- Min size: wordmark legible at ≥ 80px wide; favicon glyph ≥ 16px.

> ⚠️ **Known inconsistency to resolve:** the OG image (pink→cyan gradient) does not
> match the green brand palette. Re-cut it in brand colors when convenient.

---

## 3. Color

Defined in `data/tokens.js → PALETTE`.

### Core palette

| Token | Hex | Role |
|---|---|---|
| `accent` (primary) | `#11ff1c` | **Neon green.** CTAs, highlights, active states, accents on dark. |
| `accent3` (secondary) | `#1E3A2F` | **Forest green.** Logo mark on light, supporting accent, calmer emphasis. |
| `bg` | `#FFFFFF` | Page background / canvas. |
| `fg` | `#1A1A1A` | Primary text; also the background of "inverted" dark sections. |
| `rule` | `#000000` | Hairline borders, dividers, grid cells. |
| `grid` | `rgba(26,26,26,0.045)` | Background dot-grid texture (~4.5% black). |

> `accent2` exists in code but currently equals `accent` (`#11ff1c`). Treat them as one.

### Neutral opacity ladder

Text and hairlines are the foreground color at reduced alpha (append hex alpha):

| Token / pattern | Value | Use |
|---|---|---|
| `fgDim` | `#1A1A1A99` (60%) | Secondary text, captions, eyebrows. |
| `fgFaint` | `#1A1A1A66` (40%) | Tertiary/metadata text. |
| `${fg}55` | 33% | Hairline borders on light. |
| `${fg}44` / `${fg}22` | ~27% / 13% | Faint borders, outline-button edges. |
| On dark: `${bg}88`, `${bg}55`, `${bg}33`, `${bg}22`, `${bg}18` | — | Same ladder inverted (light on dark). |

### Usage rules
- **Neon is a spice, not a base.** Keep it to ~3–5% of any layout: CTAs, one highlighted word, active toggles. Large neon fields look cheap and fail contrast.
- **Neon needs dark text.** `#11ff1c` is a light color. On neon fills, use `#1A1A1A` text (the standard). Off-white (`#FAFAF7`) is used on some CTAs but dark is preferred for contrast.
- **Inverted sections:** flip to dark by setting background `#1A1A1A` and text `#FFFFFF`; emphasis words become neon. (See the Studio / Start / brief sections.)
- **Hairlines over shadows.** Separate with 1px rules at low opacity, not drop shadows.

---

## 4. Typography

Four roles, defined in `data/tokens.js → FONTS`. Loaded via Google Fonts in `pages/_document.js`.

| Role | Token | Family | Weights | Used for |
|---|---|---|---|---|
| Display | `serif` | **Instrument Serif** | 300, 400 (+italic) | Headlines, hero, section H2s. Elegant, editorial. |
| Alt / tagline | `sans2` | **Red Hat Display** | 300, 400, 500 | Hero tagline, supporting display text. |
| Body / UI | `sans` | **Inter** | 300, 400, 500 | Paragraphs, body copy. Falls back to `system-ui`. |
| Label / data | `mono` | **IBM Plex Mono** | 400, 500 | Eyebrows, nav, labels, metadata, button text. |
| Wordmark | — | **Tiny5** | 400 | Logo only. |

*(Space Mono is also loaded for occasional retro-data accents.)*

### Type scale (fluid `clamp()` as used in production)

| Element | Size | Line-height | Letter-spacing | Font |
|---|---|---|---|---|
| Hero H1 | `clamp(48px, 7vw, 104px)` | 0.94 | −0.025em | serif |
| Section H2 | `clamp(36px, 5vw, 72px)` | 0.96 | −0.025em | serif |
| Feature heading | `clamp(42.9px, 3.9vw, 58.5px)` | 1.2 | −0.012em | serif |
| Card / sub H2 | `clamp(24px, 2.4vw, 34px)` | 1.1 | −0.02em | serif |
| Tagline | `clamp(18px, 1.6vw, 22px)` | 1.4 | — | sans2 |
| Body | `clamp(16px, 1.4vw, 19px)` | 1.6 | — | sans |
| Body small | 15px | 1.65 | — | sans |
| Eyebrow / label | 11px (10px mobile) | — | 0.08em, UPPERCASE | mono |
| Button | 10px | — | 0.08em, UPPERCASE | mono |

**Rules:** display = Instrument Serif with tight negative tracking; labels = IBM Plex
Mono uppercase with `0.08em` tracking. Never set body copy in serif at small sizes, and
never set headlines in mono.

---

## 5. Spacing & layout

- **Grid:** 12 columns, **24px** gutter. Helper: `lib/styles/layout.js → grid12()`.
- **Breakpoint:** single break at **768px**. `.tfs-desktop-only` / `.tfs-mobile-only` toggle layouts; mobile uses `data-mreveal`, desktop `data-reveal`.
- **Spacing scale (px):** `4 · 6 · 8 · 12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 40 · 48 · 56 · 64 · 72 · 80 · 120 · 140`.
- **Section padding pattern:** horizontal `32px` desktop / `20px` mobile; generous vertical rhythm (`80–140px` desktop, `48–72px` mobile).
- **Measure:** cap body text at ~`52ch`, taglines ~`46ch`.

| Section | Desktop padding | Mobile padding |
|---|---|---|
| Hero | `0 32px` | `80px 20px 28px` |
| Standard content | `80px 32px 64px` | `48px 20px 36px` |
| Work | `120px 32px 80px` | `56px 20px 24px` |
| CTA / brief | `80px 32px 120px` | `56px 20px 72px` |

---

## 6. Radius & elevation

| Radius | Use |
|---|---|
| `2px` | Buttons, toggles, small controls. |
| `5px` | Code blocks. |
| `10px` | Cards. |
| `24px` / `32px` | Image frames, device mockups. |

**No drop shadows.** Depth comes from hairline rules (`${fg}18`, `${fg}08`), the subtle
background dot-grid, and motion, not elevation.

---

## 7. Components

Reuse the real primitives; don't reproduce them.

### Button — `components/primitives/Button.js`
Base: `borderRadius 2`, `fontFamily mono`, `fontSize 10`, `letterSpacing 0.08em`,
`padding 11px 18px`, `display inline-flex`, `gap 10`. Hover: `translateY(-1px)`
(`.tfs-btn`, 200ms). Labels are UPPERCASE, usually with a trailing ` →`.

| Variant | Props |
|---|---|
| **Primary** | `bg={accent}` (neon), `color={fg}` (dark text), `border={accent}` |
| **Secondary** | transparent bg, `color={fg}` or `accent3`, `border={`${fg}44`}` (hairline) |

### SectionLabel (eyebrow) — `components/primitives/SectionLabel.js`
Mono, `0.08em`, `fgDim`, 11px (10px mobile). Desktop spans 2 grid columns. Format like
`/SECTION 01 — WORK`.

### Form inputs — `lib/styles/forms.js`
**Underline-only** style: transparent background, no border except `borderBottom` 1px,
serif 300 input text (`clamp(18px,1.8vw,22px)`), mono uppercase labels. `inverted`
variant for dark sections. Toggle/radio chips: `radius 2`, mono 11px; active = neon fill + dark text.

### Layout
- `PageLayout` wraps a page with desktop/mobile shells (`TFSShell` / `TFSMobileShell`), nav, footer, and the reveal hook. Set `Page.noLayout = true` and pass `desktop`/`mobile` JSX (see `pages/contact.js`).
- Cards/tiles: hairline borders, hover scales image `1.012` + `filter: saturate(0.85) contrast(1.02)`, title underline grows on hover.

---

## 8. Motion

Defined in `data/tokens.js → MOTION` and `styles/globals.css`.

- **Easing (use everywhere):** `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Durations:** button 200ms · scroll reveal 800ms · drawer overlay 240ms / panel 360ms · marquee 38s desktop / 28s mobile.
- **Scroll reveal:** elements start `opacity 0; translateY(10px)` and animate in via `data-reveal` / `data-mreveal` when intersecting (threshold 0.12 desktop / 0.1 mobile). Stagger siblings with `data-reveal-delay` (~60–100ms increments).
- **Restraint:** motion is subtle: small offsets, soft fades. Respect `prefers-reduced-motion`: reveal targets should render visible when motion is reduced.

---

## 9. Imagery

- **Style:** portfolio stills and real client work, no generic stock. Editorial, textured ("shelves · katakana · CRT glow", "lantern light · menu still").
- **Delivery:** Cloudinary CDN; managed in Sanity.
- **Treatment:** slight desaturation/contrast on hover (`saturate(0.85) contrast(1.02)`).
- **Aspect ratios:** wide = natural · two-thirds = 16/9 · half = 4/3 · default tile = 3/4.
- **Captions:** mono, small, `fgDim`.

---

## 10. Voice & tone

Direct, honest, technically confident, culturally rooted; never salesy or hype.

**Do**
- Be plain and declarative: *"No templates. No clones."* · *"Built to last."*
- Show, with specifics and numbers: *"Lighthouse 95+ is the floor, not the ceiling."*
- Name local realities without apology: *"Built for how Uganda actually works."*
- Pair engineering rigor with craft: precision **and** beauty.

**Don't**
- Use buzzword filler ("synergy", "cutting-edge solutions", "leverage").
- Over-promise or pad. Say less, mean more.
- Drop the lowercase wordmark or capitalize `twofivesix` mid-sentence.

**Signature phrases:** *Bank-grade engineering meets working-artist sensibility* ·
*Designed to compete globally. Built for how Uganda actually works.* ·
*Every page is treated like it's an exhibition, because it should be.*

---

## 11. Social media

Build on the same system: **white or dark `#1A1A1A` canvas, Instrument Serif headline,
IBM Plex Mono eyebrow/footer, one neon accent.** Keep neon ≤ 5% of the frame.

| Format | Size (px) | Notes |
|---|---|---|
| Instagram / square post | 1080 × 1080 | Safe margin ≥ 80px. |
| Story / Reel | 1080 × 1920 | Keep content out of top/bottom ~250px (UI). |
| LinkedIn link card | 1200 × 627 | Headline + wordmark. |

**Always:** lowercase `twofivesix` wordmark in a corner (mono or Tiny5), one idea per
post, consistent margins. **Never:** more than 2 fonts per graphic, neon backgrounds,
centered body paragraphs.

```
ANNOUNCEMENT (1080×1080, white bg)        PROJECT SHOWCASE (1080×1080, dark bg)
┌───────────────────────────┐            ┌───────────────────────────┐
│ /NOW — Q3 2026   (mono)   │            │  [ full-bleed project still ] │
│                           │            │                           │
│  New work,                │            │  Yujo Izakaya             │
│  shipped.       (serif)   │            │  lantern light · menu     │ (serif/mono)
│                           │            │                           │
│                           │            │  twofivesix      /WORK 04 │
│  twofivesix   hello@…(mono)│           └───────────────────────────┘
└───────────────────────────┘
        ↑ one neon word or rule max

QUOTE / TESTIMONIAL (1080×1080, white bg)
┌───────────────────────────┐
│ "Every page is treated     │
│  like it's an exhibition." │  (Instrument Serif, large)
│                            │
│  — twofivesix   (mono)     │
└───────────────────────────┘
```

---

## 12. Customer comms (email & WhatsApp)

Email clients lack the brand fonts, so use **web-safe fallbacks** and keep it mostly
mono/sans on white, with neon used only for the single CTA.

- **Font stack (email):** `'Inter', Arial, Helvetica, sans-serif`; labels `'Courier New', monospace`.
- **Colors:** text `#1A1A1A`, secondary `#1A1A1A99`, CTA button `#11ff1c` bg + `#1A1A1A` text, links `#1E3A2F`.
- **Tone:** same voice as §10: short, direct, specific.

**HTML email shell**
```html
<table width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;">
  <tr><td align="center">
    <table width="560" cellpadding="0" cellspacing="0"
           style="font-family:'Inter',Arial,Helvetica,sans-serif;color:#1A1A1A;">
      <tr><td style="padding:32px 0 24px;font-family:'Courier New',monospace;
                     font-size:11px;letter-spacing:1.5px;text-transform:uppercase;">
        twofivesix · Kampala
      </td></tr>
      <tr><td style="font-size:16px;line-height:1.6;">
        <!-- message body -->
      </td></tr>
      <tr><td style="padding:28px 0;">
        <a href="{{href}}" style="background:#11ff1c;color:#1A1A1A;
           text-decoration:none;padding:12px 20px;border-radius:2px;
           font-family:'Courier New',monospace;font-size:12px;
           letter-spacing:1px;text-transform:uppercase;">{{cta}} →</a>
      </td></tr>
    </table>
  </td></tr>
</table>
```

**Email signature**
```
Obaya Dralega
twofivesix — design + engineering studio
Kampala, Uganda
hello@twofivesix.online · wa.me/256789062116
twofivesix.online · instagram.com/twofivesix
```

**WhatsApp templates** (plain, friendly, specific; links from `data/contact.js`):
- *Intro:* "Hi 👋 thanks for reaching out to twofivesix. Tell me what you're building (a URL and a rough idea is fine) and I'll come back with next steps."
- *Booking:* "Happy to talk it through. Here's my calendar for a 20-min call: calendly.com/twofivesix/20min"
- *Follow-up:* "Following up on your project, still keen to help when you're ready. No rush."

---

## 13. Quick reference

```
COLOR     accent/neon  #11ff1c     secondary  #1E3A2F
          bg #FFFFFF   fg #1A1A1A  rule #000000
          dim #1A1A1A99  faint #1A1A1A66  grid rgba(26,26,26,0.045)

TYPE      display  Instrument Serif    alt    Red Hat Display
          body     Inter               label  IBM Plex Mono (UPPER, 0.08em)
          wordmark Tiny5
          H1 clamp(48,7vw,104)/0.94/-0.025em · body clamp(16,1.4vw,19)/1.6

LAYOUT    12-col · 24px gutter · 768px break · pad 32/20px · measure ~52ch
RADIUS    2 btn · 10 card · 24/32 image      ELEVATION  none (hairlines)
MOTION    ease cubic-bezier(0.16,1,0.3,1) · btn 200ms · reveal 800ms

SOCIAL    post 1080² · story 1080×1920 · LinkedIn 1200×627 · neon ≤5%
COMMS     email font Inter→Arial · CTA #11ff1c/#1A1A1A · lowercase wordmark
CONTACT   hello@twofivesix.online · wa.me/256789062116 · twofivesix.online
```

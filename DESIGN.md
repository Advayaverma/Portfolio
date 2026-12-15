# DESIGN.md — Canonical Design System & Implementation Blueprint

**Source Reference:** Screen recording `WhatsApp Video 2026-12-16 at 01.31.50.mp4` (`00:00`–`00:39`, Groww Flashback 2026 story experience)  
**Analyzed:** 2026-12-16  
**Status:** Authoritative Design Source of Truth (self-contained specification — safe to use independently of the original video).

---

## 1. Aesthetic Thesis & Non-Negotiable Principles

**Theme:** **Tactile Archival Passport** — physical print, stitched leather, cotton security paper, handwritten signature ink, and vintage rubber stamps framed inside calm editorial story chrome.

### Core Rules (Anti-Slop Guardrails)
1. **Warm Paper, Never Stark White:** Primary light surfaces use warm archival cream (`#FBF9F2`) and parchment (`#FAF7F0`), never sterile `#FFFFFF` or cool slate grays.
2. **Dark Charcoal Ink, Never Harsh `#000000`:** Primary copy and pills use rich ink black (`#161616`) and warm charcoal (`#4A4A48`).
3. **Color Is Earned Ink Only:** Backgrounds stay neutral (ivory, parchment, espresso leather, obsidian). Accent color appears strictly as:
   - Ochre-gold (`#C8A44D`) for eyebrows, archway strokes, and outro astrolabe typography.
   - Soft pastel tints (`#DDE8FA`, `#EAE6F7`, `#FBF2DF`, `#DFF3F0`, `#FBEAE9`) for floating milestone/luggage cards.
   - Single-hue/duotone vintage stamp inks (`#CE3E56`, `#E09128`, `#D94C40`, etc.) for unlocked stamps.
4. **Physical Materiality Without Heavy Drop Shadows:** Depth comes from **hairline rules, paper edge contrast, leather trim, crease gradients, and `mix-blend-mode: multiply` ink layering** — NOT blurry SaaS box-shadows or glowing gradients.
5. **Contrastive Outro Finale:** The final reflection slide inverts completely to deep obsidian (`#111111`) with warm gold display typography and concentric astrolabe rings.

---

## 2. CSS Design Tokens (`:root`)

```css
:root {
  /* Surfaces */
  --bg-canvas: #FBF9F2;
  --bg-paper: #FAF7F0;
  --bg-paper-inset: #F3EDE0;
  --bg-leather: #563824;
  --bg-leather-dark: #422918;
  --bg-leather-light: #64432C;
  --bg-obsidian: #111111;
  --bg-pill-dark: #161616;
  --bg-pill-on-dark: #242424;

  /* Ink & Text */
  --ink-primary: #161616;
  --ink-secondary: #4A4A48;
  --ink-muted: #7A746B;
  --ink-locked: #BDB7AC;
  --ink-on-dark: #F5F3EE;
  --ink-on-dark-muted: #A6A39D;

  /* Accents & Borders */
  --accent-gold: #C8A44D;
  --accent-gold-line: #D8B75E;
  --accent-bronze-foil: #8C6A4A;
  --rule-paper: #E5DFD2;
  --rule-paper-subtle: #EAE4D7;

  /* Vintage Stamp Inks */
  --stamp-crimson: #CE3E56;
  --stamp-marigold: #E09128;
  --stamp-terracotta: #D94C40;
  --stamp-cobalt: #3569B8;
  --stamp-emerald: #2F7D5B;

  /* Pastel Card Tints (Archway Slide) */
  --card-ice: #DDE8FA;
  --card-lilac: #EAE6F7;
  --card-butter: #FBF2DF;
  --card-mint: #DFF3F0;
  --card-rose: #FBEAE9;

  /* Typography */
  --font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
  --font-script: 'Caveat', 'Reenie Beanie', 'Dancing Script', cursive;
  --font-mono: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace;

  /* Motion */
  --ease-tactile: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-flip: cubic-bezier(0.45, 0.05, 0.55, 0.95);
}
```

---

## 3. Typography System (3-Voice Pairing)

| Voice | Role | Exact Styling Rules |
| :--- | :--- | :--- |
| **1. Geometric Sans** (`--font-sans`) | Eyebrows, headlines, subtitles, checklist labels, stamp captions, CTA pills | **Eyebrow:** `11px`, `700`, `uppercase`, `letter-spacing: 0.10em`, `--accent-gold`.<br>**Headline:** `clamp(28px, 6.5vw, 34px)`, `500–600`, `line-height: 1.12`, `letter-spacing: -0.025em`, `--ink-primary`. Usually wraps to 2 balanced lines.<br>**Subtitle:** `15px–16px`, `400`, `line-height: 1.42`, `--ink-secondary`.<br>**Passport Labels:** `8px–9px`, `600`, `uppercase`, `letter-spacing: 0.08em`, `--ink-muted`.<br>**Stamp Caption:** `10.5px–11px`, `400–500`, `line-height: 1.3`, centered. |
| **2. Handwritten Ink Script** (`--font-script`) | Personal identity entries inside the passport (`Full Name`, `Location / Issued At`, `Experience / Age`) | `18px–21px`, `500`, `line-height: 1.1`, `#1F1F1F`, slight natural ink slant. Placed directly beneath rigid uppercase micro-labels to create personal warmth. |
| **3. Technical Monospace** (`--font-mono`) | Passport security dividers (`>>> ROLE <<<`, `•• TAGLINE ••`) and bottom MRZ footer | `7.5px–9.5px`, `500`, `uppercase`, `letter-spacing: 0.14em–0.18em`, `--ink-muted` / `--ink-locked`. |

---

## 4. Layout, Proportions & Responsive Stage

### Mobile Story Frame (Native 9:19.5 Proportions)
- Full-viewport warm ivory stage (`background: var(--bg-canvas)`), switching to `var(--bg-obsidian)` on the outro slide.
- Safe-area top chrome (`padding: 12px 16px 0`) + editorial header (`padding: 18px 24px 0`) + artifact stage (`flex: 1`, centered horizontally/vertically) + bottom pill (`padding-bottom: 24px`).

### Desktop & Tablet Framing (`min-width: 640px`)
Never stretch a vertical passport story across a 1440px widescreen! On larger viewports:
- Render an atmospheric outer surround (`#F2EFE6` warm gallery paper on light slides, `#0A0A0A` on dark outro) with subtle ambient vignette, or seamless `--bg-canvas` full-bleed background.
- Center the **Story Stage Container** at `width: min(440px, 92vw)` and `height: min(860px, 92vh)` (`border-radius: 28px` when framed as a floating stage, or `max-width: 460px` centered column with generous whitespace).
- Provide subtle left/right tap zones or unobtrusive `<` / `>` navigation buttons flanking the centered stage on desktop, plus full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Space`, `Escape`).

---

## 5. Exact Component & SVG Blueprints

### 5.1 Story Progress Bar & Chrome
- **Progress Track:** `display: flex; gap: 4px; width: 100%;` containing `N` pill segments (`height: 2.5px; flex: 1; border-radius: 999px;`).
  - Completed/current: `#161616` (`#FFFFFF` on dark outro).
  - Upcoming: `rgba(22, 22, 22, 0.14)` (`rgba(255, 255, 255, 0.22)` on dark outro).
- **Header Row:** `28px` circular monogram/brand mark on left; `20px` thin `×` close/reset icon on right (`stroke-width: 1.75`).
- **Floating Bottom Pill (`Share ↗` / `Contact` / `Resume`):**
  - `height: 40px; padding: 0 22px; border-radius: 9999px; background: var(--bg-pill-dark); color: #FFFFFF; font-size: 13px; font-weight: 500;`
  - **Delayed Reveal:** Starts `opacity: 0; transform: translateY(10px)` on slide enter, transitions in after `~900ms–1200ms` so the primary visual lands cleanly first.

---

### 5.2 Archway Highlight Slide (`00:02`–`00:05`)
- **SVG Archway (`viewBox="0 0 390 420"` anchored to bottom):**
  - **Outer Arch:** Concentric rounded Roman archway spanning `x: 16..374`, rising to semicircle top `y: ~20`, extending straight down to bottom edge.
  - **Inner Portal Doorway:** Narrow centered arch (`width: ~88px`, `x: 151..239`, top radius `44px`, top `y: ~225`), forming a classic doorway silhouette.
  - **Arch Details:** Double parallel stroke (`1px`–`1.25px`, `--accent-gold-line`), inner concentric dashed rings, and subtle radial spoke dividers between outer and inner rings (evoking a terminal arrival gate / brass dial).
- **5 Floating Suitcase / Milestone Cards:**
  - Positioned along the semicircular band around the doorway:
    - Top-left (`rotate(-11deg)`), Top-center (`rotate(-6deg)` or `+6deg`), Top-right (`rotate(+16deg)`), Bottom-left (`rotate(-8deg)`, largest foreground scale), Bottom-right (`rotate(+6deg)`).
  - **Card Anatomy:**
    - Top retractable suitcase handle (`width: 28%`, `height: 7px`, `border: 2px solid`, `border-bottom: none`, `border-radius: 5px 5px 0 0`).
    - Two small circular wheels at bottom left/right (`width: 8px; height: 8px; border-radius: 50%;`).
    - Card body: `border-radius: 12px`, pastel background (`--card-ice`, `--card-lilac`, `--card-butter`, `--card-mint`, `--card-rose`), `1.5px` slightly deeper tinted border, `padding: 10px 12px`.
    - Inside: white circular logo/icon chip (`28px`) + bold `#1`–`#5` tag + project/milestone name.

---

### 5.3 Closed Leather Passport Cover (`00:06`–`00:07`)
- **Outer Container:** `width: min(300px, 76%); aspect-ratio: 1 / 1.42;`
- **Shape:** `border-radius: 4px 18px 18px 4px` (flat spine left, rounded fore-edge right).
- **Leather Surface:**
  - Base gradient `linear-gradient(145deg, #5E402B 0%, #523521 60%, #482D1B 100%)`.
  - Subtle fine paper/leather noise SVG filter overlay at `opacity: 0.04`.
  - **Left Spine Crease:** Vertical rule at `left: 16px` (`1px` dark groove `rgba(25,12,5,0.5)` + `1px` right highlight `rgba(255,220,185,0.09)`).
  - **Debossed Perimeter Trim:** Inset `10px` top/right/bottom and `24px` left, `1px solid rgba(210, 175, 130, 0.22)`, `border-radius: 2px 12px 12px 2px`.
- **Centerpiece SVG (`viewBox="0 0 300 420"`):**
  - Centered slightly right of spine (`cx: 158, cy: 210`).
  - **Sunburst Rays:** `40` evenly spaced radial hairlines (`9deg` step) extending from center across the entire cover (`stroke: rgba(196, 158, 108, 0.20)`, `stroke-width: 0.75`).
  - **Guilloche Rosette Seal:** 3 concentric scalloped/sinusoidal vector rings (`r: 68, 80, 92`) rendered in bronze foil (`rgba(196, 158, 108, 0.48)`).
  - **Curved Seal Typography:** `<textPath>` top arc + bottom arc (`font-size: 7.5px; letter-spacing: 0.24em; fill: rgba(214, 180, 135, 0.75)`).
  - **Center Medallion:** Solid/outlined `42px` bronze circle with crisp minimal emblem.
- **Opening Motion Sequence:**
  1. `0ms`: Upright resting cover (`rotateZ(0deg) scale(1)`).
  2. `~700ms`: Tactile anticipation tilt (`rotateZ(-8deg) scale(1.03)` with soft shadow `0 24px 44px rgba(40, 22, 10, 0.24)`), easing `var(--ease-tactile)`.
  3. `~1400ms`: Unfolds seamlessly into the open 2-page leather-framed booklet!

---

### 5.4 Open Passport Booklet Shell (`00:08`–`00:36`)
- **Outer Leather Backing Frame:**
  - `width: min(344px, 88%); aspect-ratio: 1 / 1.44;`
  - `background: var(--bg-leather); padding: 7px; border-radius: 16px;`
  - Shows a uniform `~7px` dark espresso leather rim peeking around all four edges of the cream pages.
- **Two Stacked Half-Pages (Top Page + Bottom Page):**
  - Each half-page occupies `50%` height of the inner booklet (`background: var(--bg-paper); border: 1px solid #DDD6C5;`).
  - Top page corners: `border-radius: 9px 9px 2px 2px`. Bottom page corners: `border-radius: 2px 2px 9px 9px`.
- **Horizontal Center Spine Shadow:**
  - Positioned at `top: 50%; transform: translateY(-50%); height: 18px; width: 100%; pointer-events: none; z-index: 20;`
  - Gradient:
    ```css
    background: linear-gradient(
      to bottom,
      rgba(65, 45, 25, 0) 0%,
      rgba(65, 45, 25, 0.08) 42%,
      rgba(40, 24, 12, 0.22) 50%,
      rgba(65, 45, 25, 0.08) 58%,
      rgba(65, 45, 25, 0) 100%
    );
    ```

#### Top Page — Identity Spread
- **Background Watermark:** Subtle curved topographic / guilloche contour SVG lines (`stroke: rgba(185, 168, 138, 0.20)`, `stroke-width: 0.7`).
- **Top Banner:** Centered `11px` uppercase bold tracked title (`letter-spacing: 0.14em`), plus `>>> ROLE TAG <<<` monospace subtitle (`8.5px`, `--ink-muted`).
- **3-Column Main Grid (`padding: 10px 14px`):**
  1. **Left (`~76px`):** Framed portrait card (`aspect-ratio: 4/5`, `--bg-paper-inset`, `1px solid #D8CFC0`) with stipple/engraved sepia portrait SVG + overlapping circular gold foil seal (`34px` diameter + ribbon banner) on the bottom-left corner.
  2. **Center (`flex: 1`):** 3 vertical field blocks (`FULL NAME`, `ISSUED AT`, `BUILDER AGE` / `EXPERIENCE`), each with tiny `7.5px` uppercase label (`--ink-muted`) + handwritten script value (`--font-script`, `18px–20px`, `#1E1E1E`).
  3. **Top-Right (`~52px`):** Tilted (`rotate(-6deg)`) circular double-ring verification rubber stamp (`opacity: 0.62`, `#58554C`).
- **Bottom Divider:** Centered `7.5px` monospace rule `•• TAGLINE / MOTTO ••` flanked by `1px` dashed/solid hairlines.

#### Bottom Page — Capabilities / Stack Checklist Ledger (Spread 0)
- Centered header: `X / Y CORE CAPABILITIES` (`8.5px`, tracked, `--ink-secondary`, `padding: 9px 0 7px`).
- **2-Column Grid (`grid-template-columns: 1fr 1fr`):**
  - 5 rows (`border-top: 1px solid var(--rule-paper-subtle)`), center vertical hairline (`border-right: 1px solid var(--rule-paper-subtle)` on odd cells).
  - **Active/Unlocked Cell:** `11px`, `font-weight: 600`, `--ink-primary`, right-aligned `14px` miniature circular stamp seal icon.
  - **Inactive Cell:** `11px`, `font-weight: 400`, `--ink-locked`, right-aligned `14px` subtle `1px solid #DFD9CC` empty circle.

---

### 5.5 2×2 Stamp Quadrants & Vintage Stamp Design (`00:12`–`00:30`)
- Each stamp spread splits both top and bottom pages down the middle with a `1px dashed #DFD8C9` vertical divider, forming a clean **2×2 grid (4 stamps per spread)**.
- **Stamp Visual Language:**
  - **Distinct Geometric Silhouettes:** Rotate between circular airmail stamps, scalloped postage squares, hexagonal badges, arched shields, and rounded triangles so consecutive stamps never feel repetitive.
  - **Vintage Rubber-Ink Texture:** `mix-blend-mode: multiply` over `--bg-paper` with subtle SVG noise/speckle mask (`opacity: 0.88–0.94`) and crisp `1.25px` outer dashed/double borders.
  - **Organic Tilt:** Unlocked stamps carry subtle deliberate rotations (`-7deg` to `+8deg`), making each look hand-stamped.
  - **Locked / Upcoming State:**
    - `10px` muted padlock glyph centered at top of cell (`#A39D92`).
    - Vector badge artwork rendered in monochrome stone (`#BDB7AC`, `opacity: 0.65`, `0deg` tilt).
    - Caption text remains legible (`#5E5950`).

---

### 5.6 3D Page-Flip Mechanics (`00:13`, `00:19`, `00:25`, `00:31`)
To recreate the exact physical page turn seen in the video:
1. Place the spread inside a `perspective: 1400px` 3D context.
2. Each turning sheet is hinged at the **horizontal spine (`50%` midpoint)**:
   - Forward flip: the bottom leaf rotates `rotateX(0deg) → rotateX(180deg)` around `transform-origin: center top` (`top: 50%`).
   - Backward flip: the top leaf rotates `rotateX(0deg) → rotateX(-180deg)` around `transform-origin: center bottom`.
3. **Front & Back Leaf Faces (`backface-visibility: hidden`):**
   - **Front face:** Current bottom page (`z-index: 2`).
   - **Back face (`transform: rotateX(180deg)`):** Next top page *layered over* a faint translucent mirror watermark (`opacity: 0.14`, `scaleY(-1)`) or paper texture so mid-turn frames (`~80deg–110deg`) look like genuine cotton paper turning in 3D space.
4. **Dynamic Flip Shadow:** Animate an overlay shadow along the spine (`0 → 0.25 → 0` opacity) peaking at `90deg` so the turning leaf casts depth onto the underlying page.
5. **Respect `prefers-reduced-motion`:** Crossfade spreads cleanly (`250ms`) when reduced motion is enabled.

---

### 5.7 Summary Spread & MRZ Footer (`00:32`–`00:36`)
- Top half: Identity Spread.
- Bottom half:
  - Header: `X / Y STAMPS COLLECTED`.
  - **Fanned Stamp Strip:** Unlocked stamps laid horizontally with slight negative overlap (`margin-inline: -8px`) and alternating tilts (`-8deg`, `+4deg`, `-6deg`), `mix-blend-mode: multiply`.
  - **MRZ Footer (`margin-top: auto; padding-top: 8px;`):** Two full-width monospace lines in `--ink-locked` (`7.5px`, `letter-spacing: 0.16em`), e.g.:
    ```text
    P<IND<<PORTFOLIO2026<<ADVAYA<VERMA<<<<<<<<<<<<<
    03OF12<STAMPS<<FULLSTACK<BUILDER<<<<<<<<<<<<<<<
    ```

---

### 5.8 Dark Astrolabe Outro (`00:37`) & Entry Card (`00:38`–`00:39`)
- **Dark Outro (`--bg-obsidian`):**
  - Centered SVG astrolabe dial (`280px × 280px`): 4–5 concentric circles with dashed arcs and fine radial tick marks (`stroke: rgba(210, 175, 95, 0.25)`).
  - Gold headline (`#D9B664` → `#C49B42` subtle metallic gradient) centered over the dial, muted silver subtitle below (`#B5B3AE`).
  - Bottom tracked micro-label (`10px`, `letter-spacing: 0.16em`, `#8E8C88`) above dark pill CTA (`#242424`).
- **Entry Card (for Portfolio Home / Hub view):**
  - Rounded warm cream card (`--bg-paper`, `border-radius: 16px`, `padding: 18px 20px`) sitting against a dark or contrasting section, with eyebrow + bold title + dark pill button on the left and a layered collage of tilted colorful stamps bleeding toward the right edge.

---

## 6. Portfolio Content Mapping

| Reference Element | Portfolio Implementation |
| :--- | :--- |
| **Entry Card** | Hero / Overview trigger card (`OPEN PORTFOLIO PASSPORT >`) or direct landing cover |
| **Archway Slide** | **Flagship Highlights / Top 5** — 5 key projects, roles, or achievements styled as floating pastel cards along the gold archway |
| **Leather Passport Cover** | Personal Portfolio Cover (`PORTFOLIO ARCHIVE • ADVAYA VERMA`) with tilt-to-open reveal |
| **Top Identity Page** | **About / Profile** — stippled avatar + gold seal, handwritten `Advaya Verma`, location (`Haryana, India`), years building, verification ink stamp |
| **Bottom Checklist Ledger** | **Core Stack & Disciplines** (e.g., `Frontend`, `Backend`, `AI / ML`, `Systems`, `Design`, etc.) with stamped seals on primary skills |
| **12 Stamp Quadrants (3 Spreads)** | **Shipped Projects, Open Source & Milestones** — clickable custom rubber stamps (color ink for featured/shipped; monochrome + lock/upcoming for WIP/planned), opening detailed case-study drawers/modals |
| **Summary Spread + MRZ** | **Highlighted Stamp Collage** + interactive MRZ quick-links / resume summary |
| **Dark Astrolabe Outro** | **Contact & Next Chapter** — `"Let's build something next"`, direct email/GitHub/LinkedIn actions, and Resume/Share pill |

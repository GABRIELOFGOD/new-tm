You are reconstructing the full homepage of lambda.ai — hero, features, and hardware sections — as a pixel-perfect React component in a single file: `src/LambdaHero.tsx`. The output must be indistinguishable from the original when placed side by side by a designer.

---

## PROJECT STRUCTURE

```
src/
  LambdaHero.tsx   ← Your primary output file
  index.css        ← Imports styles_css.css + Tailwind + custom utilities
  styles_css.css   ← SOURCE OF TRUTH: all colors, fonts, spacing, animations
  main.tsx         ← Imports index.css and renders <LambdaHero />
public/
  hero-screenshot.png      ← Reference screenshot: hero section
  features-screenshot.png  ← Reference screenshot: features section
  hardware-screenshot.png  ← Reference screenshot: hardware section
  source_html.html         ← Extracted HTML structure from lambda.ai
  images/
    logo.svg               ← Lambda logo SVG
```

**Before writing any code**: read `styles_css.css` in full, then read `source_html.html`, then study all three screenshots.

---

## DESIGN SYSTEM (from styles_css.css)

### Fonts
- `var(--font-mono)`: "Suisse Intl Mono" — used for ALL body text, nav links, buttons, descriptions
- `var(--font-sans)`: "Suisse Intl" — used for ALL headings (h1–h6), eyebrow
- `var(--font-pixel)`: "apkarchivr21" — used for decorative highlighted characters in headings
- Do NOT use Inter, Roboto, or system fonts anywhere

### Colors (critical ones)
- `var(--color-neutral-900)` / `var(--color-terminal)` = `#0b0b0b` — hero/features background
- `var(--color-neutral-1000)` / `var(--color-terminal-deep)` = `#000000` — hardware section background
- `var(--color-shell)` / `var(--color-neutral-100)` = `#e7e6d9` — primary text color
- `var(--color-neutral-300)` = `#b0afa6` — secondary text color
- `var(--color-ultraviolet-500)` / `var(--color-ultraviolet)` = `#6236F4` — brand accent / secondary button bg
- `var(--color-neutral-800)` = `#262625` — border color / dividers
- `var(--color-neutral-800-faded)` = `rgba(37,37,37,0.6)` — subtle borders

### Typography scale
- `var(--text-7xl)` = 7.315rem — h1 desktop (≥1280px)
- `var(--text-6xl)` = 6rem — h1 large desktop (≥1024px)
- `var(--text-5xl)` = 4.5rem — h1 tablet (≥768px)
- `var(--text-3xl)` = 3rem — h1 mobile (≥480px)
- `var(--text-2xl)` = 2.15rem — h5 / accordion title
- `var(--text-sm)` = 0.875rem — nav links, buttons, body UI
- `var(--text-xs)` = 0.75rem — small labels, agent terminal

### Spacing
- `var(--space-xs)` = 40px
- `var(--space-2xs)` = 20px
- `var(--space-xl)` = 160px

### Button spec (EXACT — do not deviate)
- Primary (.button): background `var(--color-shell)` (#e7e6d9), color `var(--color-terminal)` (#0b0b0b), box-shadow `var(--box-shadow-rgb)`, padding 17px 36px
- Secondary (.button.button--secondary): background `var(--color-ultraviolet)` (#6236f4), color `var(--color-shell)`
- `border-radius: 0 !important` — absolutely square corners on ALL buttons, no exceptions
- Font: `var(--font-mono)`, uppercase, `var(--text-sm)`, `letter-spacing: var(--tracking-widest)`
- Hover primary: box-shadow disappears (0 0 0 0 transparent)
- Hover secondary: background `var(--color-ultraviolet-400)` (#815ef6)

### Transitions
- `var(--transition-snappy)` = `0.1s cubic-bezier(0.6, 0, 0.4, 1)`
- `var(--transition-smooth)` = `0.4s cubic-bezier(0.6, 0, 0.4, 1)`

---

## SECTION-BY-SECTION SPEC

### NAVBAR

Fixed top bar, height 68px, z-index 100.

Initial state: fully transparent background, no border.
Scrolled state (window.scrollY > 12px): background rgba(11,11,11,0.72), backdrop-filter blur(16px), border-bottom 1px solid var(--color-neutral-800). Transition: 0.4s smooth.

Left: Lambda SVG logo (src="/images/logo.svg", height 28px).

Center nav links (hidden below 1024px, visible at ≥1024px):
- Links: Cloud | Supercomputers | 1-Click Clusters | Enterprise | Pricing | Docs
- Font: var(--font-mono), var(--text-sm), color var(--color-neutral-300), hover var(--color-neutral-0)
- "Cloud", "Supercomputers", "Enterprise" have dropdown chevron (▾) and hover dropdown menus
- Dropdown: var(--color-neutral-900) bg, 1px solid var(--color-neutral-800) border, border-radius 0, opacity+translateY transition on hover

Right actions:
- "Sign in" — font-mono, text-sm, color var(--color-neutral-300)
- "Get started" — border 1px solid rgba(255,255,255,0.2), no border-radius, uppercase, font-mono, tracking-widest
- Hamburger icon (visible below 1024px)

Mobile menu: full-width panel below nav, var(--color-neutral-900) bg, border-bottom var(--color-neutral-800).

### AGENT TERMINAL SIDEBAR

Fixed right edge, full height, z-index 50.
Width: 28px.
Background: rgba(11,11,11,0.5).
Border-left: 1px solid var(--color-neutral-800).
Text: "// Lambda Agent Terminal //" rotated 90° (writing-mode: vertical-rl, rotate 180deg).
Font: var(--font-mono), var(--text-xs), color var(--color-neutral-500), letter-spacing var(--tracking-widest).

### HERO SECTION

Full-viewport section (min-height: 100dvh). Padding-top: 68px (nav height).
Background: var(--color-neutral-900) (#0b0b0b).

**Background animation (WebGL GLSL shader — NOT 2D canvas, NOT CSS gradients):**
The original lambda.ai uses a Unicorn Studio WebGL scene. Replicate it using `src/BackgroundAnimation.tsx` which implements a WebGL GLSL fragment shader.

The visual is a **warp-speed light-streak tunnel**:
- Long, thin, curved/bent light streaks radiate outward from a center vanishing point (~50% x, ~38% y)
- Streaks curve/warp as they travel outward — they bend quadratically, NOT straight lines
- Colors (weighted): 50% white/silver, 15% cyan (#72e6f2), 13% blue (#667aff), 10% magenta (#f266cc), 7% green (#66f28c), 5% gold
- Deep near-black (#0b0b0b) background everywhere
- Streaks are very long relative to screen, very thin (sub-pixel at center, slightly wider at edge)
- Dark centre at vanishing point, streaks brightest mid-way and fade at edges
- Full-scene edge vignette fades to black on all sides
- Canvas fills entire section, masked with CSS gradient on edges
- Use WebGL (not canvas 2D): `canvas.getContext('webgl')`, vertex + fragment shaders
- Fragment shader draws all streaks analytically — no per-frame CPU loop
- Runs at 60fps with ResizeObserver for responsive canvas sizing
- Disable if prefers-reduced-motion: reduce

**Eyebrow** (above heading):
- `<p class="_eyebrow_m4xpb_37">Supercomputers for training and inference</p>`
- Font: var(--font-sans), semibold (600), color var(--color-shell)
- Animate: fade+translateY(20px→0), duration 0.6s, delay 0.1s
- Responsive font: 1rem mobile, clamp(1.25rem, 2.5vw, 1.5rem) tablet+

**Heading** ("The Superintelligence Cloud"):
- Class: `h1-large _heroTitle_m4xpb_78`
- Font: var(--font-sans), semibold, line-height var(--leading-none)
- Font-size: responsive via h1.large CSS (2.6rem → 3rem → 4.5rem → 6rem → 7.315rem)
- The letter "e" in "Superintelligence" and "o" in "Cloud" use `<span data-variant="pixel">` → font-pixel (apkarchivr21) with RGB chromatic shadow (var(--box-shadow-rgb) / var(--text-shadow-rgb))
- Animate on mount: each word/fragment fades in with translateY(20px→0), staggered delays:
  - "The " → 0ms
  - "Superintellig" → 80ms  
  - "e" (pixel) → 160ms
  - "nce" → 200ms
  - newline: "Cl" → 280ms
  - "o" (pixel) → 320ms
  - "ud" → 360ms
- All via CSS animation `fade-slide-up` with animationDelay in inline style
- Reduced-motion fallback: `<h1 class="h1-large _reducedMotionTitle_m4xpb_75">` with static text (CSS shows this, hides animated one)

**CTA Buttons:**
- Container: `<div class="buttonGroup _buttonGroup_m4xpb_63">` with justify-content: center, margin-top: 50px
- Primary: `<a class="button">Launch GPU instance</a>` — white/cream bg
- Secondary: `<a class="button button--secondary">Talk to our team</a>` — ultraviolet bg
- Group animate: fade+translateY(20px→0) at 0.5s delay

### FEATURES SECTION

Background: var(--color-background) = #0b0b0b.
Top border: 1px solid var(--color-neutral-800) (#262625).
Padding: clamp(100px, 12vw, 160px) top and bottom.

Heading: `<h2 class="h2">Built for AI. Ready for superintelligence.</h2>`

Left column (medium-7): Numbered accordion, 4 items.
Right column (medium-5): Isometric datacenter SVG illustration.

Accordion items:
```
01/ You bring models. We bring the compute.
    → "Get complete AI factories integrating high-density power, liquid cooling, and NVIDIA GPUs into one system designed for peak AI performance."
    (locked: true — cannot close)

02/ Your supercomputer. Your rules.
    → "Accelerate every stage of your AI lifecycle. Train foundation models and serve billions of tokens."

03/ Orchestration, handled.
    → "Run large-scale AI workloads without the operational burden. We manage your clusters so you can focus on innovation."

04/ Experts included.
    → "Co-engineer your workloads with the very people building the infrastructure behind the world's most advanced models."
```

Accordion mechanics:
- Item 01 open by default (openIndex = 0)
- data-locked="true" on item 01 — clicking it does nothing
- Closing one item = opening another (only one open at a time)
- Max-height transition (NOT display:none): closed=0, open=400px; visibility: hidden→visible
- Open state adds class `accordionItemContentOpen`
- Number column: active item number uses class `_accordionActiveItemNumber_1wr90_1 _active_1wr90_5` → color var(--color-ultraviolet)
- Toggle char: "−" when open, "+" when closed
- Number suffix "/" comes from CSS ::after — do NOT add it in JSX
- Body text of accordion: font-mono, var(--text-base), color var(--color-neutral-300)

Isometric illustration (SVG):
- 4 stacked isometric boxes representing infrastructure layers (bottom=Co-engineering, top=Purpose-built datacenters)
- Each box has top face, left face, right face
- Active layer (matching open accordion index): ultraviolet (#6236F4) stroke, cyan accent lines, bright dots
- Inactive layers: dark (#1a1a1a) fill, neutral stroke (#262625)
- Right-side labels: "AI DEVELOPERS", "ENTERPRISE", "SUPERINTELLIGENCE" with dashed connector lines
- Label of active index is bright (var(--color-shell)), others are dim
- Dot grid on top face of each layer
- All transitions: 0.4s ease

### HARDWARE SECTION

Background: var(--color-terminal-deep) = #000000 (pure black).
Padding: clamp(100px, 12vw, 160px).

Title block (flex row at ≥768px):
- Left (58.333%): `<h2 class="hardwareHeading">The engines of<br>superintelligence</h2>` — font-sans, semibold, no color declared (inherits var(--color-shell))
- Right (41.667%): `<p class="hardwareSubtitle">Give your team the computational precision to train foundation models and serve inference at global scale.</p>` — font-mono

Horizontal accordion (flex row, gap 8px, height 610px):
- 4 cards: VR200 NVL72, GB300 NVL72, HGX B300, HGX B200
- Active card: flex-basis 46%, inactive cards share remainder
- flex-basis transitions at 0.4s cubic-bezier(0.6,0,0.4,1)

Per card:
- Background: #000000
- Border: 1px solid var(--color-neutral-800) = #262625
- Product image: absolute positioned, full card height, object-fit cover, mix-blend-mode: luminosity (inactive) or normal (active)
- Text block: anchored to bottom, black bg, height 132px (inactive) → 300px (active), transitions 0.4s 0.3s delay
  - Title: always visible, font-sans, 24px, semibold, color var(--color-shell)
  - Description: opacity 0 + translateY(-20px) → opacity 1 + translateY(0) on active (0.4s transition with 0.5s delay)
- Indicator bar: 10px, full width, var(--color-shell) default, var(--color-purple) (#6236F4) on active/hover, transitions 0.4s

Image paths (handle missing gracefully with onError fallback):
- /images/vr200.jpg
- /images/gb300.png
- /images/hgx-b300.png
- /images/hgx-b200.png

Mobile (< 768px): stack vertically, auto heights, images 300px, all text visible.

---

## RESPONSIVENESS

| Breakpoint | Hero heading | Nav | Hardware |
|---|---|---|---|
| < 480px | 2.6rem | hamburger only | stacked column |
| 480–767px | 3rem (text-3xl) | hamburger only | stacked column |
| 768–1023px | 4.5rem (text-5xl) | hamburger only | row (reduced height) |
| 1024–1279px | 6rem (text-6xl) | full nav | row 610px |
| ≥ 1280px | 7.315rem (text-7xl) | full nav | row 610px |

Agent Terminal sidebar: hidden below 768px (display: none) OR overlay-safe at 16px width.

---

## ACCESSIBILITY

- All interactive elements: proper role, aria-expanded, aria-label
- Accordion content: role="region", inert="" when closed
- Canvas: aria-hidden="true"
- Agent terminal: aria-label="Lambda Agent Terminal"
- Images: meaningful alt text
- prefers-reduced-motion: disable all animations, show content immediately

---

## CODE STANDARDS

- Single file: src/LambdaHero.tsx
- All sub-components in the same file (Navbar, AgentTerminal, HeroSection, AnimatedHeroTitle, FeaturesSection, IsometricIllustration, HardwareSection)
- Export: `export default function LambdaHero()`
- Use CSS class names from styles_css.css directly (e.g., className="button button--secondary")
- Tailwind only for layout utilities where CSS classes don't cover it
- Canvas cleanup: always cancelAnimationFrame + removeEventListener in useEffect cleanup
- No hardcoded hex values (use CSS variables). Only exceptions: canvas rgba() animation values where CSS vars can't be used
- TypeScript strict mode compliant
- Install packages without version pins: `npm install package-name`


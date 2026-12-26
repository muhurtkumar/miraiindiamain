Here is your detailed, editorial-grade design prompt for the Miraii India hero section:

---

## MIRAII INDIA — HERO SECTION DESIGN PROMPT

---

**BRAND COLOR EXTRACTION FROM LOGO**

The entire visual language is pulled directly from the Miraii logo. The dominant color is a deep, authoritative indigo-navy — not a bright blue, not a corporate cobalt, but a serious, almost aristocratic dark navy that sits between midnight blue and imperial purple, approximately `#1E2080`. Paired against it is a pure, clean white with zero warmth. These two colors — the deep navy and the hard white — own the entire page. No third accent color is introduced. No gold. No silver. No gradients that drift into irrelevance. The depth comes from layering tones of the same navy at varying opacities, creating a sense of atmosphere rather than decoration.

---

**BACKGROUND — THE FOUNDATION**

The hero background is a single, full-viewport, high-resolution architectural photograph. The image shows the interior view looking outward through a large, floor-to-ceiling UPVC window system — the kind that frames a dramatic outdoor landscape, perhaps a misty mountain range, an open horizon, or a city skyline at the golden hour. The photograph is desaturated approximately 60% and tinted with a deep navy color overlay at roughly 55% opacity, so the image reads as atmospheric and moody rather than literal. The viewer can still perceive the texture, the depth, and the scale of the window frame in the photograph, but the image is a stage — not the performance. The photo is set to `object-fit: cover`, filling the entire viewport from edge to edge with no gaps. This background image is bound to a parallax system that causes it to drift upward at approximately 40% the speed of the user's scroll, creating the feeling that the world outside the window is slowly revealing itself as you move down the page.

---

**LAYOUT — CENTRALISTIC EDITORIAL GRID**

The entire hero is built on a centered axis. Every element — headline, subline, and the single call-to-action — is aligned to the horizontal center of the page. There are no left-aligned blocks, no asymmetric columns, no sidebar content. The layout feels like a printed editorial spread from a high-end architecture or design magazine — Wallpaper, Dezeen, or Gestalten. The content occupies a narrow vertical spine at the center of the screen, with generous breathing room on all sides. The viewport is 100vh, and the content block sits at approximately 50% vertical position, optically centered with a slight upward pull so it feels balanced rather than mathematically perfect.

---

**TYPOGRAPHY — THE HERO HEADLINE**

The headline is the single most important element on the page. It is enormous. Think 130px to 160px on desktop, scaling fluidly downward for smaller screens. The typeface is a high-contrast, editorial serif — something in the family of Playfair Display, Cormorant Garamond, or an equivalent refined display serif — set in white. The headline is split across three lines:

Line 1 — `Welcome to` — set in a lighter weight, around 300, at approximately 40% of the full headline size. It acts as a preface, a whisper before the shout.

Line 2 — `Miraii India` — set in the heaviest weight available, 800 or 900, at full size. This is the statement. Each letter is tracked out slightly — perhaps 0.02em letter-spacing — so the word feels architectural, each letter standing like a structural column.

Line 3 — `The Future Built Now` — set in a thin italic weight, around 200 or 300, at approximately 50% of the full headline size. This creates a typographic rhythm: preface, shout, whisper. Three weights, three scales, one vertical spine.

---

**TEXT REVEAL ANIMATION — BASELINE REVEAL**

Every line of text enters through a baseline reveal animation. Each line of text starts positioned 100% below its container — fully hidden beneath a clip path or overflow mask — and rises upward into view as if emerging from beneath the earth. The animation uses a cubic-bezier easing curve that is extremely fast at the start and decelerates to zero at the finish — something like `cubic-bezier(0.76, 0, 0.24, 1)` — giving it the feeling of a printed letter stamping itself into position and then settling. There is no fade. No opacity change. The text simply rises and stops. Clean. Physical. Precise.

Line 1 animates first, with a 200ms delay after page load. Line 2 follows with a 400ms delay. Line 3 follows at 600ms. The stagger is not rushed — there is enough gap between each line that the viewer reads each one as it arrives, like pages turning.

---

**SUBHEADLINE — THE BRAND STATEMENT**

Directly below the three-line headline, after a generous vertical gap — approximately 48px — sits a single paragraph of body copy. The text reads:

*"India's fastest-growing manufacturer of premium UPVC and System Aluminium windows and doors — built for durability, designed for the way modern spaces live and breathe."*

This copy is set in a clean, geometric sans-serif — Inter, DM Sans, or equivalent — at approximately 18px to 20px, in white at 70% opacity. It is set at a max-width of 580px, centered, with a line-height of 1.7 so it reads slowly and deliberately. This line also enters via a baseline reveal, but it rises more slowly and from a shorter distance — 60px rather than 100% — arriving approximately 900ms after page load. It should feel like a calm sentence spoken after a bold declaration.

---

**CALL TO ACTION — SINGLE, RESTRAINED**

One call-to-action link sits 48px below the subheadline. It is not a button in the conventional sense — no border-radius, no drop shadow, no gradient fill. It is a text link with a fine rule beneath it, styled in white, set in the same geometric sans-serif at 13px, tracked out at 0.2em letter-spacing, all uppercase. Something like: `EXPLORE OUR WORK`. To the right of the text, a horizontal line extends approximately 32px — a dash, a direction, an arrow drawn in restraint. On hover, the line extends smoothly to 56px over 300ms with an ease-out curve. The entire element also enters with a baseline reveal at approximately 1100ms delay.

---

**THE MIRAII LOGO — POSITIONED TOP LEFT**

The logo from the uploaded file sits in the top-left corner of the hero, at approximately 140px wide, with 40px padding from the top and left edges. It appears at full opacity with a subtle entrance animation — a 40px upward movement from its starting position to its resting position over 600ms, with 0ms delay. It is the first thing that animates in.

---

**NAVIGATION — MINIMAL, HORIZONTAL**

Across the top of the page, aligned to the right, sit the navigation links: `Products`, `Projects`, `About`, `Contact`. Set in the geometric sans-serif at 13px, all-caps, white, tracked at 0.15em. No underlines. No hover boxes. On hover, the text transitions from 100% white to 70% white over 200ms. The navigation enters with a downward fade from `-20px` over 700ms, beginning at 100ms delay.

---

**SCROLL INDICATOR — BOTTOM CENTER**

At the very bottom center of the hero, approximately 32px from the viewport bottom, sits a single animated scroll indicator. Not an arrow. Not a mouse icon. A single vertical line — 1px wide, 40px tall — in white at 40% opacity. Inside it, a child element representing a small highlight slides downward repeatedly from top to bottom of the line, looping infinitely with a 1.4-second interval. Beneath the line, the word `SCROLL` in 10px caps, white at 30% opacity, tracked out to 0.3em. This element fades out the moment the user begins scrolling.

---

**PARALLAX SYSTEM — THREE LAYERS**

The parallax is three-layered. The background photograph moves at 40% scroll speed. A very faint texture overlay — a subtle noise grain applied at 4% opacity over the navy tint — moves at 20% scroll speed, giving the surface a barely perceptible breathing quality. The hero text block itself moves at 10% scroll speed upward, so as the user scrolls, the text lifts gently, as if being carried on the motion. These three rates of movement create genuine depth without theatrical exaggeration.

---

**TRANSITION INTO THE ABOUT SECTION**

The hero section does not end with a hard edge. As the user scrolls past 80% of the hero's height, the navy overlay on the background photograph begins to increase in opacity — from 55% to 95% — over approximately 200px of scroll distance, until the background image is almost completely consumed by the deep navy. The about section below begins from this deep navy, making the transition feel like the page inhales — the exterior world disappears, and the story of the brand begins in solid, grounded color. The about section's first headline rises into view through the same baseline reveal system, continuing the visual language established in the hero without interruption.

---

**WHAT THIS SHOULD FEEL LIKE**

When you land on this page, the photograph breathes behind the text. The words rise from the ground one line at a time, unhurried, confident. The navy is not cold — it is deep. The white is not sterile — it is precise. There is no animation fighting for your attention. Everything moves in service of one thought: this company builds things that last, and its website should feel like it was built the same way.
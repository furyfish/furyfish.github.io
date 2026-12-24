---
name: Furyfish Studio
description: A sunny meadow postcard from a tiny free-to-play game studio.
colors:
  coral: "#E87461"
  apricot: "#F4A460"
  meadow-green: "#5BA67D"
  cream-paper: "#FFF8F0"
  cocoa-ink: "#3D2E1F"
  walnut: "#6B5744"
  driftwood: "#9B8A78"
  sky-blue: "#87CEEB"
  sky-mist: "#B8E6F0"
  hill-sage: "#8FBC8F"
  hill-leaf: "#6DAE6D"
  text-secondary: "#5E4B39"
  text-muted: "#76654F"
  brick-ink: "#8F3424"
  leaf-ink: "#2F6B4B"
  bark-ink: "#2E2117"
  accent-text-start: "#A8432F"
  accent-text-end: "#9A4F12"
  night-muted: "#A39784"
  night-bg: "#1A1510"
  night-text: "#F0E8D8"
  night-apricot: "#F4A460"
  night-mint: "#7ECFA0"
typography:
  display:
    fontFamily: "Quicksand, Nunito, -apple-system, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-1px"
  headline:
    fontFamily: "Quicksand, Nunito, -apple-system, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 700
  title:
    fontFamily: "Quicksand, Nunito, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Nunito, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Quicksand, Nunito, -apple-system, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    letterSpacing: "0.5px"
rounded:
  sm: "10px"
  md: "16px"
  lg: "24px"
  full: "9999px"
spacing:
  card-gap: "28px"
  container-pad: "24px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "#2E2117"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-secondary:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.cocoa-ink}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  game-card:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.cocoa-ink}"
    rounded: "{rounded.lg}"
  game-tag:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.coral}"
    rounded: "{rounded.full}"
    padding: "3px 10px"
---

# Design System: Furyfish Studio

## Overview

**Creative North Star: "The Meadow Postcard"**

The site reads like a sunny postcard sent from a small studio: a bright sky, drifting clouds and layered green hills sit fixed behind the page, and soft frosted cards float over them. Warm cream paper, cocoa-brown ink and a coral-to-apricot glow carry the tone. It feels homely and personal, not corporate.

Density is low and rounded. Everything is pill-shaped or 16 to 24px soft, and interactive things spring upward with a small overshoot. A dark theme turns the same scene into a night meadow instead of inverting it.

**Key Characteristics:**
- A fixed sky, cloud and hill scene behind frosted-glass surfaces
- Coral-to-apricot gradient reserved for calls to action and accent text
- Pill buttons and 24px cards that lift on hover with a bouncy overshoot
- Quicksand headings over Nunito body, in warm brown rather than black
- Light and dark themes of equal standing

## Colors

A warm, sun-faded palette: cream paper and cocoa ink, with coral and apricot for action and meadow green for "free" and positive cues.

### Primary
- **Sunset Coral** (#E87461): primary actions, tags, hover borders and the start of the CTA gradient.
- **Apricot Glow** (#F4A460): the gradient's second stop and the primary accent in dark theme.

### Secondary
- **Meadow Green** (#5BA67D): the "Free" price pill and nearest hill. Dark theme uses Night Mint (#7ECFA0).

### Neutral
- **Cream Paper** (#FFF8F0): page background and the base of card and nav surfaces (at 85% opacity).
- **Cocoa Ink** (#3D2E1F): primary text. Walnut (#6B5744) for secondary text, Driftwood (#9B8A78) for muted text.
- **Night Bark** (#1A1510) and **Lantern Cream** (#F0E8D8): dark theme background and text.
- **Sky Scene** (#87CEEB, #B8E6F0, #FFF8E7 top to bottom; hills #8FBC8F, #6DAE6D, #5BA67D): the fixed backdrop. Dark theme swaps it for #0D1B2A, #1B2838, #2A2520.

### Named Rules
**The Gradient-Is-Action Rule.** The coral-to-apricot gradient appears on buttons and the hero accent line only. It is never a background wash.

**The Warm-Brown Rule.** Text is never pure black or white; it stays cocoa in light theme and lantern cream in dark theme.

**Text on warm surfaces.** In the light theme coral is a fill, not a text color: accent text uses Brick Ink (#8F3424), "Free" uses Leaf Ink (#2F6B4B), and the hero accent line runs #A8432F to #9A4F12. The dark theme keeps apricot and mint text.

## Typography

**Display Font:** Quicksand (with Nunito, system sans fallback)
**Body Font:** Nunito (with system sans fallback)

**Character:** Rounded geometric headings with a friendly humanist body. Both are soft-terminal faces that echo the pill and card shapes.

### Hierarchy
- **Display** (700, 3.2rem, 1.15, -1px): hero title; 2.4rem at 768px, 2rem at 480px.
- **Headline** (700, 2.4rem): section titles.
- **Title** (700, 1.25rem, 1.3): game card titles; modal title 1.8rem.
- **Body** (400, 1rem, 1.6): paragraphs. Hero tagline 1.15rem at max 520px, section copy 1.05rem.
- **Label** (700, 0.7rem to 0.95rem, 0.5px): tags (uppercase), buttons, nav links.

### Named Rules
**The Two-Family Rule.** Quicksand for anything that names or acts, Nunito for anything that is read.

## Layout

A single centered column, max 1100px wide with 24px side padding, over a fixed full-viewport sky. The hero is a 1.3fr / 0.7fr grid (copy left, fish scene right) that stacks and centers at 1024px. Game cards sit three to a row with 28px gaps (a short last row is centered), falling to two at 1024px and one capped at 400px at 768px. A row of app icons under the hero buttons links straight to the App Store. Sections are separated by about 80px of vertical space. The nav is a sticky pill that becomes a non-sticky two-row card at 768px. Breakpoints: 1024, 768, 480.

## Elevation & Depth

Soft and lifted. Surfaces are translucent cream or bark at 85% with backdrop blur (8 to 20px), a hairline warm border, and a diffuse shadow, so the sky scene shows through. Depth also comes from the parallax-style cloud and hill layers.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 8px 32px rgba(100, 80, 60, 0.08)`): resting cards, nav, about and contact panels. Dark theme: `0 8px 32px rgba(0,0,0,0.3)`.
- **Hover** (`box-shadow: 0 16px 48px rgba(100, 80, 60, 0.14)`): hovered cards and the modal. Dark theme: `0 16px 48px rgba(0,0,0,0.4)`.
- **Accent Glow** (`box-shadow: 0 6px 24px rgba(232, 116, 97, 0.2)`, hover `0 12px 36px rgba(232, 116, 97, 0.3)`): coral glow under buttons.

### Named Rules
**The Lift Rule.** Interactive surfaces rise (translateY -2px to -8px) and gain a stronger shadow on hover; they never change size layout.

## Shapes

Round and friendly. Pills (9999px) for buttons, tags, nav, badges and toggles; 24px for cards and panels; 16px and 10px for smaller containers. Card art is a full-bleed square (5:4 on phones); hero app icons are 56px squircles. Borders are 1 to 1.5px warm hairlines (rgba(180,140,100,0.2)) that turn coral on hover.

## Components

### Buttons
- **Shape:** full pill (9999px), 14px 28px padding; small store button 8px 18px.
- **Primary:** coral-to-apricot gradient, dark Bark Ink (#2E2117) Quicksand 700 text (white fails contrast on this gradient), accent glow shadow.
- **Secondary:** translucent cream with 1.5px border and backdrop blur; border turns coral on hover.
- **Hover:** rises 3px with a bouncy overshoot (`all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)`).

### Chips
- **Game tag:** uppercase 0.7rem coral text on a 8% coral tint, hairline border, pill.
- **Free price:** meadow-green text on a 10% green tint, pill.

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** translucent cream (85%) with 12px blur.
- **Shadow Strategy:** Soft at rest, Hover on hover; card rises 8px and border turns coral.
- **Internal Padding:** media area 32px; info area 20px 24px 24px, ending in a hairline-divided footer with price and store button.

### Navigation
- Sticky 16px from top, pill-shaped, blurred translucent cream with a soft shadow. Brand fish and name left, links centre, theme toggle (sun/moon sliding dot) and EN / DE / VI switcher right. Under 768px it stops being sticky and becomes a two-row card: brand and controls, then links.

### Fish Scene (signature)
- A large fish emoji drifting in the hero with bubbles and twinkling sparkles; the visual signature of the studio.

## Do's and Don'ts

### Do:
- **Do** keep both themes intentional: night is a night meadow, not an inverted day.
- **Do** keep the coral-to-apricot gradient on actions and the hero accent only.
- **Do** use pills (9999px) for anything tappable and 24px for cards.
- **Do** keep text in warm browns, never #000 or #FFF.
- **Do** keep the skip link and visible focus on interactive elements.

### Don't:
- **Don't** use sharp corners or hard black shadows.
- **Don't** put gradient washes behind large areas or body text.
- **Don't** animate layout properties; motion stays on transform and opacity.
- **Don't** add corporate or competitive styling; the studio is small and personal.

---
name: Luminous Engineering
colors:
  surface: '#fbf9fa'
  surface-dim: '#dbd9db'
  surface-bright: '#fbf9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f4'
  surface-container: '#efedef'
  surface-container-high: '#e9e8e9'
  surface-container-highest: '#e4e2e3'
  on-surface: '#1b1c1d'
  on-surface-variant: '#43474c'
  inverse-surface: '#303032'
  inverse-on-surface: '#f2f0f2'
  outline: '#74777d'
  outline-variant: '#c4c6cd'
  surface-tint: '#4e6073'
  primary: '#162839'
  on-primary: '#ffffff'
  primary-container: '#2c3e50'
  on-primary-container: '#96a9be'
  inverse-primary: '#b5c8df'
  secondary: '#526069'
  on-secondary: '#ffffff'
  secondary-container: '#d3e2ed'
  on-secondary-container: '#56656e'
  tertiary: '#362308'
  on-tertiary: '#ffffff'
  tertiary-container: '#4e381c'
  on-tertiary-container: '#c1a17d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4fb'
  primary-fixed-dim: '#b5c8df'
  on-primary-fixed: '#091d2e'
  on-primary-fixed-variant: '#36485b'
  secondary-fixed: '#d6e5ef'
  secondary-fixed-dim: '#bac9d3'
  on-secondary-fixed: '#0f1d25'
  on-secondary-fixed-variant: '#3b4951'
  tertiary-fixed: '#ffddb7'
  tertiary-fixed-dim: '#e3c19b'
  on-tertiary-fixed: '#291802'
  on-tertiary-fixed-variant: '#5a4225'
  background: '#fbf9fa'
  on-background: '#1b1c1d'
  surface-variant: '#e4e2e3'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style
The design system is engineered for the 2026 software engineering landscape, where technical prowess is balanced by human-centric elegance. The brand personality is **sophisticated, precise, and effortlessly modern**, targeting high-growth tech firms and elite engineering teams.

The visual style is a hybrid of **High-End SaaS Minimalism** and **Soft Glassmorphism**. It prioritizes extreme clarity through generous whitespace and a "light-first" approach. Surfaces feel weightless, utilizing subtle translucency and micro-interactions to create a sense of depth without clutter. The emotional response is one of calm confidence and architectural integrity.

## Colors
The palette is anchored in a professional **Soft Navy (#2C3E50)** for core legibility and structural elements, contrasted against a vast **White (#FFFFFF)** canvas. 

**Pastel Blue (#E3F2FD)** serves as the primary functional tint for backgrounds and soft interactive states. Gradients should be used sparingly, primarily for high-level call-to-actions or decorative "aura" glows behind featured project cards to provide a futuristic 2026 aesthetic. Neutral grays are kept cool-toned to maintain the crisp, clean environment.

## Typography
This design system utilizes **Plus Jakarta Sans** for its approachable yet professional geometric rhythm. 

- **Hierarchy:** Display type uses aggressive negative letter-spacing and heavy weights to command attention. 
- **Readability:** Body text is set with generous line-height (1.6) to ensure technical documentation and case studies remain highly legible.
- **Accents:** Labels and tags utilize a slight uppercase tracking to distinguish metadata from narrative content.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid** model. Content is centered within a 1280px max-width container for desktop viewing, shifting to a fluid 12-column grid for tablets and a single-column stack for mobile.

- **Vertical Rhythm:** Large section gaps (120px+) are used to separate major portfolio chapters, creating a "breathable" narrative flow.
- **Padding:** Internal card padding is generous (minimum 32px) to reinforce the airy SaaS aesthetic.
- **Sticky Navigation:** A glassmorphic header remains fixed to the top, utilizing a backdrop-blur of 20px and 70% opacity.

## Elevation & Depth
Elevation is communicated through **Soft Ambient Shadows** and **Glassmorphic Layering** rather than harsh borders.

1.  **Level 0 (Base):** Solid White (#FFFFFF) or very light gray (#F8F9FA).
2.  **Level 1 (Cards):** Subtle white background with a 1px inner stroke (Soft Blue) and a long, diffused shadow (0px 20px 40px rgba(44, 62, 80, 0.04)).
3.  **Level 2 (Modals/Active States):** Glassmorphic surfaces with a `backdrop-filter: blur(12px)` and a slight gradient border to simulate a "glowing edge."

Depth is also enhanced by "Aura Blurs"—large, low-opacity pastel blue circles positioned behind key content blocks to pull them forward visually.

## Shapes
The shape language is defined by **large, friendly radii**. Standard UI elements like buttons and inputs use a 0.5rem (Rounded) base. However, primary containers and project cards must use a **2xl radius (1.5rem)** to align with the 2026 soft-tech trend. Interactive image masks may even extend to 3xl for a "liquid" feel.

## Components
- **Buttons:** Primary buttons use the Soft Navy (#2C3E50) with white text and a subtle elevation on hover. Secondary buttons use a Pastel Blue (#E3F2FD) background with Navy text.
- **Cards:** Project cards are the hero of the design system. They feature a 1.5rem border radius, glassmorphic header accents, and a "lift" animation on hover (+4px Y-axis).
- **Chips/Tags:** Used for tech stacks. Small, rounded-pill shapes with a soft blue background and navy text. No borders.
- **Input Fields:** Minimalist design with a focus on the active state. When focused, the 1px border transitions into a subtle Pastel Blue glow.
- **Navigation:** The sticky header uses a frosted glass effect. Menu items use the `label-md` type style with a bottom-border slide animation on hover.
- **Progress Indicators:** For scroll tracking, use a thin 2px Soft Blue line at the very top of the viewport.
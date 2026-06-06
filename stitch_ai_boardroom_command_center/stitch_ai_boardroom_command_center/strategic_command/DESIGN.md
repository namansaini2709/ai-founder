---
name: Strategic Command
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d8'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#918fa1'
  outline-variant: '#464555'
  surface-tint: '#c3c0ff'
  primary: '#c3c0ff'
  on-primary: '#1d00a5'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#4d44e3'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#006e4b'
  on-tertiary-container: '#67f4b7'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  mono-data:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  container-max: 1440px
---

## Brand & Style
The design system is engineered for high-stakes decision-making environments. It embodies a **Strategic Command Center** aesthetic—authoritative, sophisticated, and hyper-focused. The brand personality is one of "The Silent Advisor": intelligent, precise, and unobtrusive until a critical insight is required.

The visual style is a fusion of **Corporate Modernism** and **Refined Glassmorphism**. It utilizes a deep-space background to reduce cognitive load during long sessions, while layering information through translucent surfaces that mimic advanced military or financial monitoring interfaces. Every element serves a functional purpose, avoiding unnecessary decoration in favor of data density and clarity.

## Colors
The palette is rooted in deep, authoritative tones to maintain a serious boardroom atmosphere.

- **Primary (Indigo):** Used for "Commit" actions, strategic CTAs, and active navigational states.
- **Secondary (Amber/Gold):** Strictly reserved for "Conflict Alerts," warnings, or high-priority items requiring immediate executive attention.
- **Backgrounds:** A base of #020617 (Deep Navy) provides the canvas, with #0F172A and #1E293B creating the hierarchical structure of the command center.
- **Accents:** Success states use a muted emerald (#10B981) to balance the amber warnings.

## Typography
The typography system prioritizes legibility and a "technical" feel. **Inter** provides a clean, neutral foundation for narrative content and executive summaries. **Geist** is introduced for labels and data points to provide a subtle monospaced, developer-tool precision that suits the "Command Center" theme.

- **Headlines:** Use tight letter spacing and semi-bold weights to convey strength.
- **Labels:** Small-caps are used for metadata, status indicators, and table headers to distinguish them from primary reading text.
- **Data:** Use monospaced numerals for financial figures and AI confidence scores to ensure vertical alignment in dashboards.

## Layout & Spacing
This design system employs a **Fixed Grid** approach for the main cockpit views and a **Fluid Sidebar** for contextual tools.

- **Desktop:** 12-column grid with a 1440px max-width. Large 40px outer margins provide "breathing room" that feels premium and intentional.
- **Rhythm:** An 8px linear scaling system is used for component internal spacing, while a 4px "micro-grid" is used for tight data displays.
- **Density:** High information density is permitted in the central stage, but it must be framed by generous negative space at the layout boundaries to maintain an "Executive" feel.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional drop shadows. This simulates a series of transparent glass heads-up displays (HUDs).

- **Surface Tiers:**
    - **Level 0 (Background):** Solid #020617.
    - **Level 1 (Main Cards):** Semi-transparent #1E293B at 60% opacity with a 12px Backdrop Blur.
    - **Level 2 (Modals/Popovers):** Higher opacity (80%) with a vibrant 20px blur and a 1px solid border at 20% white opacity.
- **Outlines:** Instead of shadows, use "Inner Glow" borders—1px strokes that are slightly lighter than the surface they sit on. This creates a crisp, technical edge.

## Shapes
The shape language is "Soft" but leaning toward "Sharp." A consistent **4px (0.25rem)** radius is used for small elements (inputs, tags), while **8px (0.5rem)** is the standard for large containers and cards. 

This restrained roundedness maintains a professional, architectural feel—avoiding the playfulness of fully rounded corners while escaping the harshness of 90-degree angles.

## Components
Consistent component styling reinforces the authoritative tone of the system.

- **Buttons:** Primary buttons use the Indigo (#4F46E5) fill with white text. Secondary buttons should be "Ghost" style—transparent with a 1px slate border.
- **Conflict Alerts:** Specialized cards for AI-detected conflicts use a 1px Amber (#F59E0B) border and a very subtle amber tint in the background blur (approx 5% opacity).
- **Data Chips:** Small, rectangular tags with Geist Mono text. Use these for AI "Confidence Scores" or "Market Sector" tags.
- **Executive Input Fields:** Minimalist design with only a bottom border in the inactive state, becoming a full-frame subtle glass container on focus.
- **Boardroom Cards:** These are the primary containers. They must feature the 1px subtle border and backdrop blur to separate them from the deep background without using heavy shadows.
- **Status Indicators:** Small, glowing dots (using CSS `box-shadow` for the glow effect) to indicate real-time AI processing or live data feeds.
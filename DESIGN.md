---
name: Bruno Camarneiro
description: Personal site and CV of a frontend engineering leader; warm paper, ink type, one copper accent.
colors:
  ink: "#1A1A1A"
  graphite: "#333333"
  beige: "#F4EFE6"
  ivory: "#FFFFFA"
  copper: "#9F5A3D"
typography:
  display:
    fontFamily: "EB Garamond, Playfair Display, Georgia, serif"
    fontSize: "8rem"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "EB Garamond, Playfair Display, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "EB Garamond, Playfair Display, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  ordinal:
    fontFamily: "JetBrains Mono, Fira Code, monospace"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  sm: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section: "128px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.beige}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  link-cta:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  link-cta-hover:
    textColor: "{colors.copper}"
  card:
    backgroundColor: "{colors.beige}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
    padding: "24px"
  chip:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  code-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: Bruno Camarneiro

## Overview

**Creative North Star: "The Printed Portfolio"**

The site reads like a good paper CV that happens to be on a screen: warm beige stock, black ink, a serif for names and headings, a quiet sans for reading, and a single copper accent that appears the way a stamp or a pencil mark would. Nothing animates for its own sake and nothing competes with the name. The first screen is a very large, light-weight name in serif, the title beneath it, and three links.

Density is low and rhythm is slow: large vertical gaps between sections, hairline rules instead of boxes, short measures for body text. The system persuades by restraint. Recruiters scan, so every surface has one obvious focal point and the contact paths (CV, LinkedIn, GitHub, email) are always plain text links, never decorated buttons.

**Key Characteristics:**
- Warm paper background (beige) with near-black ink text; ivory only inside dark code blocks.
- One accent, copper, used for emphasis numerals, link hover, and small headings.
- Serif display type at light weight and tight tracking; sans for body; mono only for ordinals and code.
- Hairline borders at 10% ink instead of shadows or filled panels.
- Generous whitespace and a 4rem faint grid texture behind the hero only.

## Colors

A restrained, warm-neutral palette: paper, ink, a mid-dark grey, and one burnt-copper accent.

### Primary
- **Burnt Copper** (`colors.copper`, #9F5A3D): The only accent. Used for key-stat numerals, the 01/02/03 ordinals, default link color, card subheadings and link hover. It was darkened to this value to meet WCAG AA on beige (commit 30f347d); do not lighten it.

### Neutral
- **Warm Beige Paper** (`colors.beige`, #F4EFE6): Page background, header (at 95% with blur), and focus-ring offset.
- **Ink** (`colors.ink`, #1A1A1A): Headings, primary text, solid buttons, code block background. At 5% to 10% opacity it makes the hairline borders and chip fills.
- **Graphite** (`colors.graphite`, #333333): Secondary text, nav links at rest, metadata, often at 70% to 90% opacity for long descriptive copy.
- **Ivory** (`colors.ivory`, #FFFFFA): Text on ink only (code blocks).

### Named Rules
**The One Voice Rule.** Copper is the only accent and covers a small share of any screen. If a second accent seems needed, use weight or size instead.

**The Paper Rule.** The page ground is always beige, never pure white. Ivory exists only as text on ink.

## Typography

**Display Font:** EB Garamond (with Playfair Display, Georgia, serif)
**Body Font:** Inter (with Manrope, system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with Fira Code, monospace), ordinals and code only

**Character:** A bookish serif at light weight against a neutral grotesque. Editorial and calm, closer to a printed CV than a tech landing page.

### Hierarchy
- **Display** (regular 400 in the hero; 3.75rem, 6rem at md, 8rem at lg; line-height 0.85, tracking -0.05em): The hero name, split over two lines.
- **Headline** (regular 400, 2.25rem, 3rem at md, serif, tight tracking): Section titles such as "Expertise" and the CV page title.
- **Title** (regular 400, 1.5rem to 1.875rem, serif): Expertise item titles and the hero job title line (sans, 1.5rem to 1.875rem, light).
- **Body** (Inter 400, 1rem, 1.125rem at md, leading relaxed; descriptive paragraphs 1.25rem light, max about 42rem): Reading text. Keep measures near 65 to 75ch.
- **Label** (Inter 400 to 500, 0.875rem): Stat captions, dates, metadata, chips.
- **Ordinal** (JetBrains Mono, 3.75rem, copper): The 01, 02, 03 markers.

### Named Rules
**The Regular Serif Rule.** Large serif headings are regular (400, the lightest weight EB Garamond ships) with tight tracking; weight is saved for the CV's small headings (medium).

## Layout

Single column, left-aligned, inside two containers: narrow (max 56rem) and wide (max 80rem), both with 2rem side padding rising to 3rem at md. Pages are stacked full-width sections separated by a 10% ink hairline, with 8rem (py-32) to 12rem (py-48 at md) vertical padding. The hero fills the viewport height. Expertise items use a two-column grid, a 120px ordinal column and a flexible text column, collapsing to one column on small screens. Stats use a 2 then 3 column grid. The header is sticky with a bottom hairline. Spacing follows the Tailwind 4px base, with large steps (gap-8, gap-24, space-y-24) between content groups.

## Elevation & Depth

Flat. There are no box shadows anywhere. Depth comes from 10% ink hairline borders, a translucent blurred sticky header (beige at 95%, `backdrop-blur-sm`), and, in the hero only, a faint 4rem square grid at about 6% opacity, faded out by a radial mask and gently pulsing between 8% and 10% opacity.

### Named Rules
**The Flat-By-Default Rule.** Separation is by whitespace and hairlines. A shadow is a defect.

## Shapes

Mostly square and typographic. Cards use gently curved 8px corners (`rounded-lg`), chips are full pills, inline code and focus targets use 4px, and links and nav items have no container at all. Borders are 1px at 10% ink. Arrows (→) are inline glyphs, not icons.

## Components

### Buttons
- **Shape:** Gently curved (8px).
- **Primary (solid):** Ink fill, beige text, 12px by 24px padding, medium weight; hover fades the fill to 90%. Used sparingly on the CV page.
- **Text CTA (the prevailing pattern):** Large light-weight text link (1.25rem) in ink or graphite, no underline, trailing arrow that slides 8px right on hover while the text turns copper.
- **Focus:** 2px ink ring with a 2px offset in beige, on every interactive element.

### Chips
- **Style:** Pill, 5% ink fill, graphite 0.875rem text, 4px by 12px padding, no border. Used for skills and tags.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** Beige at 50%, which reads as the page color.
- **Shadow Strategy:** None; 1px 10% ink border.
- **Internal Padding:** 24px. Subheading in copper medium, body in graphite.

### Navigation
- **Style:** Sticky header, serif semibold name wordmark left, links right in Inter medium at 1rem, 2rem apart.
- **States:** Graphite at rest, ink on hover and when current (`aria-current`). Blog link appears only when a post is published. Focus uses the standard ink ring.
- **Mobile:** Same single row; no menu collapse.

### Code
- **Style:** Inline code on 5% ink with 4px corners in mono; blocks are ink with ivory text and 8px corners.

## Do's and Don'ts

### Do:
- **Do** keep beige as the ground and ink for text; use graphite for secondary copy.
- **Do** use copper for a few focal points only, at the AA-safe value #9F5A3D.
- **Do** separate sections with a 1px 10% ink hairline and large vertical padding.
- **Do** keep headings in EB Garamond, regular weight (400; EB Garamond has no 300), tight tracking.
- **Do** show a 2px ink focus ring (2px beige offset) on every interactive element.
- **Do** write copy without em dashes.

### Don't:
- **Don't** add box shadows, gradients on surfaces, glassmorphism beyond the header blur, or filled colored panels.
- **Don't** introduce a second accent color or lighten copper below AA contrast.
- **Don't** use pure white as a page background.
- **Don't** decorate contact links as heavy buttons; they stay plain text links with an arrow.
- **Don't** use the mono face for anything but ordinals and code.

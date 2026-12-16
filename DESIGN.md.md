# Design System Inspired by DoingTheSEO

> Auto-extracted from `https://doingtheseo.com/` on 2026-12-16

## 1. Visual Theme & Atmosphere

High-contrast dark mode with vivid accents — feels modern, technical, and focused.

The hero section leads with "Dominate Search. Scale Authority." followed by "Propelling Bolton & Global brands to Page #1 with aggressive technical SEO and proprietary high-auth".

**Key Characteristics:**
- Outfit as the heading font
- Plus Jakarta Sans as the body font for all running text
- Heading weight 900, letter-spacing -6px
- Dark background (#020617) as the primary canvas
- Primary accent `#2563eb` used for CTAs and brand highlights
- 8 shadow level(s) detected — tinted shadows
- Rounded corners (12px+) creating a friendly, approachable feel
- Tags: dark, rounded, colorful, bold-typography, serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#2563eb`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Secondary Accent** (`#9333ea`) · `--color-secondary`: Secondary brand, hover states, complementary highlights.
- **Background** (`#020617`) · `--color-bg`: Page background, primary canvas.
- **Background Secondary** (`#2563eb`) · `--color-bg-secondary`: Cards, surfaces, alternating sections.

### Text
- **Text Primary** (`#e2e8f0`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#94a3b8`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#010410`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#0f172a` | `--palette-1` | section | large | text-light |
| 2 | `#2563eb` | `--palette-2` | block | large | text-light |
| 3 | `#020617` | `--palette-3` | block | large | text-light |
| 4 | `#10b981` | `--palette-4` | text-accent | large | text-dark |
| 5 | `#9333ea` | `--palette-5` | section | large | text-light |
| 6 | `#ffffff` | `--palette-6` | badge | large | text-dark |
| 7 | `#3b82f6` | `--palette-7` | text-accent | medium | text-light |
| 8 | `#059669` | `--palette-8` | button | medium | text-light |
| 9 | `#fb923c` | `--palette-9` | text-accent | medium | text-dark |
| 10 | `#64748b` | `--palette-10` | text-accent | small | text-light |
| 11 | `#94a3b8` | `--palette-11` | text-accent | small | text-dark |
| 12 | `#475569` | `--palette-12` | text-accent | small | text-light |

## 3. Typography Rules

- **Heading Font:** `Outfit`, sans-serif
- **Body Font:** `Plus Jakarta Sans`, sans-serif

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | Outfit | 120px | 900 | 108px | -6px |
| H2 | Outfit | 60px | 900 | 60px | normal |
| H3 | Outfit | 20px | 700 | 28px | normal |
| H4 | Outfit | 13px | 900 | 19.5px | 1.3px |
| Body | Plus Jakarta Sans | 10px | 700 | 15px | 1px |
| Small | Plus Jakarta Sans | 14px | 700 | 20px | normal |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `250px` | headings |
| H1 | `120px` | headings |
| H2 | `72px` | headings |
| H3 | `60px` | headings |
| H4 | `48px` | headings |
| Body L | `36px` | body / supporting text |
| Body | `30px` | body / supporting text |
| Small | `24px` | body / supporting text |
| XS | `20px` | body / supporting text |
| Caption | `18px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: transparent;
  color: #e2e8f0;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button

```css
.btn-ghost {
  background: transparent;
  color: #e2e8f0;
  border-radius: 12px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 2

```css
.btn-ghost-2 {
  background: transparent;
  color: #cbd5e1;
  border-radius: 12px;
  padding: 10px 10px;
  font-size: 15px;
  font-weight: 500;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 3

```css
.btn-ghost-3 {
  background: transparent;
  color: #cbd5e1;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 15px;
  font-weight: 500;
  border: none;
  cursor: pointer;
}
```

### Pill Button

```css
.btn-pill {
  background: transparent;
  color: #ffffff;
  border-radius: 9999px;
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 4

```css
.btn-ghost-4 {
  background: transparent;
  color: #ffffff;
  border-radius: 24px;
  padding: 24px 40px;
  font-size: 14px;
  font-weight: 900;
  border: none;
  cursor: pointer;
}
```

## 5. Layout Principles

- **Base spacing unit:** `32px` — use multiples (64px, 96px, 128px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `32px` | card |
| spacing-2 | `24px` | card |
| spacing-3 | `10px` | element |
| spacing-4 | `48px` | card |
| spacing-5 | `40px` | card |
| spacing-6 | `128px` | section |
| spacing-7 | `8px` | element |
| spacing-8 | `16px` | element |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-button | `12px` | button |
| radius-card | `40px` | card |
| radius-button | `8px` | button |
| radius-card | `16px` | card |
| radius-card | `24px` | card |
| radius-card | `48px` | card |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(59, 130...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(59, 130...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |


## 7. Do's and Don'ts

### Do
- Use `#020617` as the primary background color
- Use `Outfit` for all headings and `Plus Jakarta Sans` for body text
- Use `#2563eb` as the single dominant accent/CTA color
- Maintain `32px` as the base spacing unit — all gaps should be multiples
- Keep the overall feel dark — use dark surfaces throughout
- Use rounded corners (`12px`+) consistently for all interactive elements
- Use serif fonts for headlines to maintain editorial authority
- Make headlines large and bold — typography is the hero element
- Embrace bold color combinations — playful energy is the point
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 900 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute Outfit/Plus Jakarta Sans with generic alternatives
- Don't use irregular spacing — stick to 32px grid
- Don't introduce bright white surfaces — they break the dark palette
- Don't use sharp corners — they feel hostile in this rounded design language
- Don't mix in geometric sans-serif headlines — it breaks the editorial tone
- Don't use pure black (#000000) for text — use `#e2e8f0` instead
- Don't add decorative elements not present in the original design — no badges, ribbons, banners, or ornaments unless the source site uses them
- Don't invent UI patterns the source site doesn't have — if the original has no NEW badge, don't add one just because a red is in the palette

## 8. Responsive Behavior

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile | < 640px | Single column, stack sections, reduce font sizes ~80% |
| Tablet | 640–1024px | 2-column where appropriate, maintain spacing ratios |
| Desktop | 1024–1440px | Full layout as designed |
| Wide | > 1440px | Max-width container, center content |

- Touch targets: minimum 44×44px on mobile
- Maintain 32px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #020617
Text:        #e2e8f0
Accent:      #2563eb
Secondary:   #9333ea
Border:      #010410
```

### Example Prompts

1. "Build a hero section with a `#020617` background, `Outfit` heading in `#e2e8f0`, and a `#2563eb` CTA button."
2. "Create a pricing card using background `#2563eb`, border `#010410`, `Plus Jakarta Sans` for text, and 96px padding."
3. "Design a navigation bar — `#020617` background, `#e2e8f0` links, `#2563eb` for active state."
4. "Build a feature grid with 3 columns, 96px gap, each card using the card component style."
5. "Create a footer with `#2563eb` background, `#e2e8f0` text, and 64px padding."

### Iteration Guide

1. Start with layout structure (sections, grid, spacing)
2. Apply colors from the palette — background first, then text, then accents
3. Set typography — font families, sizes from the type scale, weights
4. Add components — buttons, cards, inputs using the specs above
5. Apply border-radius consistently across all elements
6. Add shadows for depth — use the extracted shadow values, not defaults
7. Check responsive behavior — test mobile and tablet layouts
8. Final pass — verify all colors match, spacing is consistent, fonts are correct

## 10. CSS Custom Properties

> 2 custom properties extracted from `:root` / `html` stylesheets.

### Color Variables

| Variable | Value |
|---|---|
| `--brand-blue` | `#3b82f6` |
| `--brand-purple` | `#8b5cf6` |

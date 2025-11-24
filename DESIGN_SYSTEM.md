# Talist.ai Design System

A comprehensive design template for building consistent, beautiful interfaces with our Neobrutalism-inspired design system.

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Themes Overview](#themes-overview)
3. [Typography](#typography)
4. [Color System](#color-system)
5. [Spacing & Layout](#spacing--layout)
6. [Components](#components)
7. [Animation & Motion](#animation--motion)
8. [Usage Guidelines](#usage-guidelines)

---

## Design Philosophy

Our design system is built on **Neobrutalism** principles:

- **Bold & Playful**: Heavy borders, solid shadows, vibrant colors
- **Honest & Direct**: No gradients, no blur effects, solid colors
- **Interactive Feedback**: Elements respond with movement (translate on hover)
- **Typography-First**: Clash Display font for personality and impact
- **Accessible**: High contrast, clear visual hierarchy

### Core Principles

1. **Hard Shadows**: `4px 4px 0px 0px` black shadows on all interactive elements
2. **Thick Borders**: `2px` solid black borders
3. **Small Border Radius**: `5px` (--radius: 5px)
4. **Bold Typography**: Font weight 700 for headings, 500 for body
5. **Interactive Movement**: Elements translate `-4px, -4px` on hover with `8px` shadow

---

## Themes Overview

### Available Themes

| Theme | Description | Best For |
|-------|-------------|----------|
| `neo-dark` | **Default** - Dark neobrutalism with purple accent | Main app experience |
| `neo` | Light neobrutalism with purple accent | Bright environments |
| `light` | Clean professional light theme | Corporate contexts |
| `dark` | Standard dark theme | Low-light environments |
| `talist` | Brand purple light theme | Marketing materials |
| `talist-dark` | Brand purple dark theme | Alternative dark mode |

### Theme Configuration (next-themes)

```tsx
<ThemeProvider
  attribute="class"
  defaultTheme="neo-dark"
  themes={['light', 'dark', 'neo', 'neo-dark', 'talist', 'talist-dark']}
>
```

---

## Typography

### Font Family

**Primary Font**: Clash Display (Variable Font)

```css
font-family: 'Clash Display', sans-serif;
```

### Font Files Required

Place in `/public/fonts/`:
- `ClashDisplay-Extralight.otf` (200)
- `ClashDisplay-Light.otf` (300)
- `ClashDisplay-Regular.otf` (400)
- `ClashDisplay-Medium.otf` (500)
- `ClashDisplay-Semibold.otf` (600)
- `ClashDisplay-Bold.otf` (700)

### Font Weights

```css
--font-weight-base: 500;    /* Body text */
--font-weight-heading: 700; /* Headings */
```

### Usage Classes

```html
<h1 class="font-clash font-heading">Bold Heading</h1>
<p class="font-base">Body text with medium weight</p>
```

### Type Scale

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| h1 | 4xl-7xl | 700 | Page titles |
| h2 | 3xl-5xl | 700 | Section headers |
| h3 | xl-2xl | 700 | Card titles |
| h4 | lg | 600 | Subsections |
| body | base | 500 | Primary content |
| small | sm | 500 | Secondary content |
| caption | xs | 500 | Labels, metadata |

---

## Color System

### OKLCH Color Space

We use OKLCH for perceptually uniform colors. Format: `oklch(lightness chroma hue)`

### Neo Dark Theme (Default)

```css
/* Backgrounds */
--background: oklch(29.68% 0.0791 315.62);        /* Deep purple-gray */
--secondary-background: oklch(23.93% 0 0);        /* Near black */
--card: oklch(23.93% 0 0);
--popover: oklch(23.93% 0 0);

/* Foreground */
--foreground: oklch(92.49% 0 0);                  /* Light gray text */
--muted-foreground: oklch(70% 0 0);               /* Dimmed text */

/* Primary (Purple) */
--primary: oklch(67.34% 0.2314 309.13);           /* Vibrant purple */
--primary-foreground: oklch(0% 0 0);              /* Black text on primary */

/* Secondary & Muted */
--secondary: oklch(29.68% 0.0791 315.62);
--muted: oklch(35% 0.05 315);

/* Accent */
--accent: oklch(50% 0.15 310);

/* Borders (Black for neo style) */
--border: oklch(0% 0 0);

/* Destructive */
--destructive: #FF4444;

/* Shadow */
--shadow: 4px 4px 0px 0px var(--border);
```

### Neo Light Theme

```css
/* Backgrounds */
--background: oklch(94.11% 0.036556 308.0303);    /* Light purple tint */
--secondary-background: oklch(100% 0 0);           /* Pure white */
--card: oklch(100% 0 0);

/* Foreground */
--foreground: oklch(0% 0 0);                       /* Pure black */
--muted-foreground: oklch(40% 0 0);

/* Primary (Purple) */
--primary: oklch(71.9% 0.198 310.03);
--primary-foreground: oklch(0% 0 0);

/* Borders */
--border: oklch(0% 0 0);                           /* Black borders */

/* Shadow */
--shadow: 4px 4px 0px 0px var(--border);
```

### Chart Colors

```css
/* Neo Dark */
--chart-1: #D494FF;  /* Purple */
--chart-2: #E0B700;  /* Yellow */
--chart-3: #00BD84;  /* Green */
--chart-4: #EB6D00;  /* Orange */
--chart-5: #008AE5;  /* Blue */

/* Neo Light */
--chart-1: #CA7AFF;
--chart-2: #FACC00;
--chart-3: #00D696;
--chart-4: #FF7A05;
--chart-5: #0099FF;
```

---

## Spacing & Layout

### Base Spacing

```css
--radius: 5px;  /* Border radius for neo themes */
--spacing-boxShadowX: 4px;
--spacing-boxShadowY: 4px;
```

### Spacing Scale (Tailwind)

| Class | Size | Usage |
|-------|------|-------|
| `p-1` | 4px | Tight padding |
| `p-2` | 8px | Compact elements |
| `p-4` | 16px | Standard padding |
| `p-6` | 24px | Card padding |
| `p-8` | 32px | Section padding |
| `gap-4` | 16px | Standard gap |
| `gap-6` | 24px | Comfortable spacing |
| `gap-8` | 32px | Large gaps |

### Container Widths

```css
max-w-7xl  /* 1280px - Main content */
max-w-5xl  /* 1024px - Narrow content */
max-w-4xl  /* 896px - Article width */
max-w-3xl  /* 768px - Form width */
max-w-2xl  /* 672px - Dialog width */
```

---

## Components

### Card Component

```tsx
// Standard Card
<Card className="p-6">
  <h3>Card Title</h3>
  <p>Card content...</p>
</Card>

// Neo themes automatically apply:
// - 2px black border
// - 4px 4px shadow
// - Hover: translate(-4px, -4px) with 8px shadow
```

**CSS Applied in Neo Themes:**
```css
& [data-slot="card"],
& .card {
  border-width: 2px !important;
  border-color: var(--border) !important;
  box-shadow: var(--shadow) !important;
  border-radius: var(--radius) !important;
}

& [data-slot="card"]:hover {
  transform: translate(-4px, -4px) !important;
  box-shadow: 8px 8px 0px 0px var(--border) !important;
}
```

### Button Component

```tsx
// Primary Button
<Button>Click Me</Button>

// Variants
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="secondary">Secondary</Button>
```

**Neo Button Styles:**
```css
& button {
  border-width: 2px !important;
  border-color: var(--border) !important;
  box-shadow: var(--shadow);
  font-weight: 700 !important;
  font-family: 'Clash Display', sans-serif !important;
}

& button:hover {
  transform: translate(-4px, -4px) !important;
  box-shadow: 8px 8px 0px 0px var(--border) !important;
}

& button:active {
  transform: translate(0, 0) !important;
  box-shadow: none !important;
}
```

### Input Component

```tsx
<Input
  placeholder="Enter text..."
  className="border-2"
/>
```

**Neo Input Styles:**
```css
& input {
  border-width: 2px !important;
  border-color: var(--border) !important;
  box-shadow: var(--shadow) !important;
}

& input:focus {
  box-shadow: 8px 8px 0px 0px var(--border) !important;
}
```

### Badge Component

```tsx
<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
```

**Neo Badge Styles:**
```css
& [data-slot="badge"] {
  border-width: 2px !important;
  border-color: var(--border) !important;
  font-weight: 700 !important;
}
```

### Avatar Component

```tsx
<Avatar>
  <AvatarImage src="/avatar.png" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

**Neo Avatar Styles:**
```css
& [data-slot="avatar"] {
  border-width: 2px !important;
  border-color: var(--border) !important;
}
```

---

## Animation & Motion

### Framer Motion Integration

```tsx
import { motion } from 'framer-motion';

// Fade in from bottom
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>

// Staggered children
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.1 }}
>
```

### Standard Transitions

```css
/* Component transitions */
transition: transform 0.1s ease, box-shadow 0.1s ease;

/* Color transitions */
transition-colors (Tailwind class)
```

### Hover States (Neo Style)

```css
/* Default state */
transform: translate(0, 0);
box-shadow: 4px 4px 0px 0px var(--border);

/* Hover state */
transform: translate(-4px, -4px);
box-shadow: 8px 8px 0px 0px var(--border);

/* Active/Pressed state */
transform: translate(0, 0);
box-shadow: none;
```

---

## Usage Guidelines

### Implementing Neo Theme Toggle

```tsx
'use client';
import { useTheme } from 'next-themes';

function NeoThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isNeoLight = theme === 'neo';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isNeoLight ? 'neo-dark' : 'neo')}
    >
      {isNeoLight ? <Moon /> : <Sun />}
    </Button>
  );
}
```

### Custom Neo Utility Classes

```css
/* Add to globals.css */
.neo-card {
  border: 2px solid var(--border);
  box-shadow: var(--shadow);
  border-radius: var(--radius);
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.neo-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 8px 8px 0px 0px var(--border);
}

.neo-button {
  border: 2px solid var(--border);
  box-shadow: var(--shadow);
  font-weight: 700;
  font-family: 'Clash Display', sans-serif;
}
```

### Do's and Don'ts

**Do:**
- Use solid colors, no gradients
- Apply 2px black borders on interactive elements
- Use 4px/8px hard shadows
- Use Clash Display for headings
- Keep border-radius at 5px
- Add hover translate effects

**Don't:**
- Use blur effects or glassmorphism in neo themes
- Use rounded-full on cards (pills OK for badges)
- Use subtle/thin borders
- Use gradient backgrounds
- Use light/feathered shadows

### File Structure

```
/public/fonts/
  ClashDisplay-Extralight.otf
  ClashDisplay-Light.otf
  ClashDisplay-Regular.otf
  ClashDisplay-Medium.otf
  ClashDisplay-Semibold.otf
  ClashDisplay-Bold.otf

/app/
  globals.css          # Theme definitions
  layout.tsx           # ThemeProvider setup

/components/
  ThemeToggle.tsx      # Theme switcher component
  ui/                  # shadcn/ui components
```

---

## Quick Reference

### CSS Variables Cheat Sheet

```css
/* Colors */
var(--background)
var(--foreground)
var(--primary)
var(--primary-foreground)
var(--secondary)
var(--muted)
var(--muted-foreground)
var(--accent)
var(--border)
var(--destructive)

/* Layout */
var(--radius)          /* 5px in neo themes */
var(--shadow)          /* 4px 4px 0px 0px var(--border) */

/* Fonts */
var(--font-clash)      /* 'Clash Display', sans-serif */
```

### Tailwind Classes for Neo

```html
<!-- Card -->
<div class="border-2 border-border shadow-shadow rounded-[5px]">

<!-- Button -->
<button class="border-2 border-border shadow-shadow font-bold font-clash">

<!-- Hover effect -->
<div class="hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_var(--border)]">
```

---

## Version History

- **v1.0.0** - Initial design system with neo-brutalism themes
- Includes: Clash Display font, neo/neo-dark themes, component styles

---

*Design System for Talist.ai - Built with Next.js, Tailwind CSS, shadcn/ui*

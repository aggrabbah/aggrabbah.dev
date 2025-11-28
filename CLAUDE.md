# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website (aggrabbah.dev) built with Vite, Tailwind CSS v4, and vanilla JavaScript. It features animated hero section with custom typography and a modern design aesthetic.

## Development Commands

- **Start dev server**: `pnpm dev` (or `npm run dev`)
- **Build for production**: `pnpm build` (or `npm run build`)
- **Preview production build**: `pnpm preview` (or `npm run preview`)

## Architecture

### Tech Stack
- **Build tool**: Vite 7.x
- **Styling**: Tailwind CSS v4 with custom theme configuration
- **Animations**: anime.js v4 for spring physics and timeline animations
- **Package manager**: pnpm (lock file present)

### Project Structure

```
/
├── src/
│   ├── main.js           # Entry point with anime.js animations
│   ├── style.css         # Main styles with @theme config
│   ├── css/
│   │   ├── expose.css       # Expose font family declarations
│   │   └── clash-display.css # ClashDisplay font declarations
│   └── fonts/            # Font files (Expose and ClashDisplay families)
├── public/
│   └── profile.jpg       # Profile image asset
├── index.html            # Entry HTML with hero section
└── vite.config.js        # Vite config with Tailwind plugin
```

### Styling System

**Tailwind CSS v4 Configuration** (`src/style.css`):
- Uses `@theme` directive for Tailwind v4 custom theme configuration
- Custom color palette defined in `:root` CSS variables:
  - Primary: `#ee6c4d` (coral/orange)
  - Secondary: `#628395` (blue-gray)
  - Background: `#2a2d34` (dark gray)
  - Alt background: `#272838` (darker gray)
- Custom fonts:
  - Title font: `ClashDisplay-Bold` via `--font-aggrabbah`
  - Body/UI: `Expose-Regular` via `--font-sans`, `--font-body`, `--font-mono`
- Dark mode class system available (`.dark` class)

**Custom CSS Patterns**:
- `.hero-border`: Animated conic gradient border using CSS custom property `--border-progress` (0-100%)
- `.agh-title`: Applies ClashDisplay-Bold font family

### Animation System

All animations in `src/main.js` use anime.js:

1. **Hero entrance animations** (spring physics with 0.4 bounce, 500ms):
   - `.bio-text`: translates from -20rem to +20rem on X axis
   - `.profile-picture`: translates from +20rem to -20rem on Y axis

2. **Border progress animation** (800ms delay, 1500ms duration):
   - `.hero-border`: animates `--border-progress` from 0% to 100%
   - Creates left-to-right loading effect with easeInOutQuad easing

### HTML Structure

`index.html` contains:
- Two full-screen sections (`h-screen w-screen`)
- Hero section with flexbox-centered content:
  - Bio text (title + tagline)
  - Profile picture
  - Animated border container
- Projects section (placeholder)
- Script module import for `src/main.js`

## Important Notes

- **Font Loading**: Two custom font families with multiple weights are loaded. ClashDisplay is used for the main title, Expose for body text.
- **CSS Variables for Animation**: The border animation relies on CSS custom property `--border-progress` being animated by anime.js.
- **Tailwind v4**: Uses the new `@theme` directive instead of `tailwind.config.js`. Theme customization happens in CSS files.
- **No TypeScript**: Pure vanilla JavaScript project.
- **No Router**: Single-page static site (currently).

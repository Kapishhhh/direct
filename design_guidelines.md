# Personal Portfolio Design Guidelines - Kapish Sah

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern developer portfolios like Bruno Simon, Brittany Chiang, and contemporary Dribbble/Behance portfolio trends. Emphasis on bold typography, smooth animations, and a sophisticated dual-theme system.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 12 8% 8% (deep charcoal)
- Surface: 12 8% 12% (elevated elements)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%
- Accent Primary: 200 95% 55% (vibrant cyan-blue)
- Accent Secondary: 280 85% 65% (purple accent for highlights)

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 12 8% 12%
- Text Secondary: 0 0% 40%
- Accent Primary: 200 90% 45%
- Accent Secondary: 280 80% 50%

### B. Typography
- Primary Font: 'Inter' or 'DM Sans' (Google Fonts) - modern, clean sans-serif
- Headings: 700 weight, tight letter-spacing (-0.02em)
- Hero Name: 4xl to 6xl (responsive), 800 weight
- Hero Roles: xl to 2xl, 500 weight, slight text opacity (90%)
- Body: 400 weight, base to lg size, 1.6 line-height
- Buttons: 600 weight, uppercase, 0.05em letter-spacing

### C. Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-20 to py-32 (responsive)
- Container max-width: max-w-6xl
- Component gaps: gap-6 to gap-12

### D. Component Library

**Welcome Splash Screen**
- Full viewport overlay with blur backdrop
- Large animated text: "Welcome to my portfolio website"
- Fade-in (0.5s) → Hold (2s) → Fade-out (0.5s)
- Z-index: 9999, prevents interaction during display

**Hero Section**
- Split layout: 60% content, 40% visual element
- Text hierarchy: Small greeting → Large name → Role list → Tagline
- Two prominent CTAs: "Download CV" + "Get In Touch"
- Subtle gradient mesh background effect (low opacity)
- Hero image suggestion: Abstract 3D illustration or gradient mesh visual on right side

**About Section**
- Horizontal flex layout: Small circular profile image (180px-220px) on left, content on right
- Image: Circle frame with subtle border, slight shadow in dark mode
- Short skills list: 4-6 inline skill badges with rounded corners (px-4 py-2)
- Bio paragraph: max-width for readability

**Projects/Work Showcase**
- Grid layout: 2 columns on desktop, 1 on mobile
- Project cards: Image thumbnail, title, tech stack tags, brief description
- Hover effect: Lift (translateY -4px) + shadow increase + accent border glow

**Experience Section**
- Simple vertical timeline: Year marker → Title → Company → Description
- Connector line (thin, accent color) on left side
- No card backgrounds, just clean typography with spacing
- Hover state: Slight highlight on individual experience items

**Buttons**
- Primary style: Solid accent background, white text, rounded-lg
- Size: px-8 py-3 (consistent across Download CV, Get In Touch, and skill tags)
- Hover: Brightness increase, subtle scale (1.02), shadow enhancement
- Active: Scale down (0.98)

**Navigation**
- Fixed header with blur backdrop on scroll
- Theme toggle: Moon/Sun icon with smooth rotation transition
- Mobile: Hamburger menu with slide-in drawer

### E. Animations

**Page Load**
- Welcome splash: Fade sequence (total 3 seconds)

**Scroll Reveal**
- Sections fade + slide from left/right alternating
- Use Intersection Observer
- Stagger children elements by 100ms
- Duration: 0.6s, ease-out timing

**Micro-interactions**
- Button hovers: All buttons have brightness + scale transform
- Card hovers: Projects lift with shadow
- Link hovers: Underline slide-in effect
- Theme toggle: Smooth color transitions (300ms)

**Hero Text**
- "Hi I am" fades in first
- Name slides up with fade (delay 200ms)
- Roles cascade in (each delayed 100ms)
- Tagline fades last

## Images

**Hero Visual**: Abstract 3D render or gradient mesh illustration (right side of hero) - suggest using modern geometric shapes or flowing gradients that complement the color scheme

**Profile Image**: Professional headshot in circular frame within About section - positioned left side, small size (180-220px), subtle shadow/border treatment

**Project Thumbnails**: Screenshots or mockups of work - maintain 16:9 aspect ratio, use subtle rounded corners

## Accessibility & Theme
- Maintain WCAG AA contrast ratios in both themes
- Theme preference saved to localStorage
- Smooth theme transitions (all elements 300ms)
- Focus states with accent color outline
- Reduced motion preference support

## Technical Notes
- Use CSS custom properties for theme switching
- Bootstrap grid for responsive layout structure
- Tailwind utilities for spacing and styling
- React hooks for scroll animations and theme state
- Vanilla JS for smooth scroll behavior
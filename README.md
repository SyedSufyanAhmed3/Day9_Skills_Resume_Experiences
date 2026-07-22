# Web Development Internship — Day 9

Premium portfolio deliverable featuring three sections: **Skills**, **Resume Download**, and **Experience**, built with a dark blue + purple glassmorphism design system.

## 🎯 Overview

This project was built as the Day 9 submission for a Web Development Internship. It focuses on three self-contained, production-quality sections that can be dropped into a larger portfolio site.

## 📁 Project Structure

```
portfolio-day9/
├── index.html          # Semantic HTML5 markup for all 3 sections
├── style.css           # Organized, token-driven stylesheet (600+ lines)
├── script.js           # Vanilla JS — animations & interactions
├── README.md           # This file
└── assets/
    ├── icons/           # Reserved for custom icon assets
    ├── images/          # Reserved for custom image assets
    └── resume.pdf        # Placeholder resume file (replace with your own)
```

## ✨ Features

### Skills Section
- 7 skill cards: HTML5, CSS3, JavaScript, Bootstrap, Git & GitHub, Responsive Design, UI/UX Basics
- Animated, scroll-triggered progress bars with a shimmer sweep
- Counting percentage numbers
- Font Awesome brand/solid icons per skill
- Glow + lift hover animation per card

### Resume Download Section
- Custom SVG document illustration with gentle floating animation
- Glassmorphism card on a gradient border
- "Download CV" and "View Resume" buttons with a material-style ripple effect
- File type, file size, and last-updated metadata
- Toast confirmation on download

### Experience Section
- Vertical timeline with animated pulsing marker
- Role: **Web Development Intern** at **Codomax Digital Solutions** (2026)
- Responsibility checklist and technology tags
- Glass timeline card with hover lift + glow

## 🎨 Design System

- **Theme:** Dark navy background with purple → blue → pink gradient accents
- **Typography:** Google Fonts — Poppins (300–800 weights)
- **Icons:** Font Awesome 6 (CDN)
- **Layout:** CSS Grid + Flexbox, fully responsive (desktop / tablet / mobile)
- **Motion:** IntersectionObserver-driven fade-up / zoom scroll reveals, hover micro-interactions, floating illustration, button ripple, animated gradient progress bars
- **Accessibility:** Respects `prefers-reduced-motion`, visible focus states, semantic landmarks

## 🛠️ Tech Stack

- HTML5 (semantic elements)
- CSS3 (custom properties, Grid, Flexbox, keyframe animations, glassmorphism)
- Vanilla JavaScript (ES6+, no frameworks or libraries)
- Font Awesome CDN
- Google Fonts CDN

No Bootstrap. No Tailwind. No React. No build tools required.

## 🚀 Getting Started

1. Download or clone this folder.
2. Replace `assets/resume.pdf` with your actual resume file (keep the same filename, or update the `href` in `index.html`).
3. Open `index.html` directly in a browser, or serve it with any static server.

```bash
# Optional: serve locally
npx serve .
```

## 📱 Responsive Breakpoints

| Breakpoint | Width       | Behavior                                   |
|------------|-------------|---------------------------------------------|
| Desktop    | > 1024px    | Full multi-column grid layouts               |
| Tablet     | ≤ 1024px    | Resume card stacks, type scale reduces       |
| Mobile     | ≤ 768px     | Hamburger nav, single-column skills grid     |
| Small      | ≤ 420px     | Full-width stacked buttons and metadata      |

## ✏️ Customization Notes

- All colors, spacing, radii, and motion timings are defined as CSS custom properties in `:root` at the top of `style.css` — update tokens once, and the whole UI updates.
- Skill percentages are controlled via the `data-percent` attribute on each `.skill-card` and the matching `data-width` on its `.progress-bar`.
- Update `#fileSize` and `#lastUpdated` spans in `index.html` to reflect your real resume file.

---
Built with care for internship submission — Day 9.

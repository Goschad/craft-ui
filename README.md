# craft/ui

> A personal Next.js component library — built to be copied, not installed.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055ff?style=flat-square)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?style=flat-square)

---

## What is this

A growing collection of UI components, scroll interactions, background effects, and animation patterns built for reuse across my projects.

Each component is written in TypeScript, styled with Tailwind CSS, and animated with Framer Motion or GSAP. The library runs as a Next.js app with a live preview and copy-paste code for every component.

Not a package. Not a design system. Just well-made, production-ready pieces.

---

## Components

| Category | Components |
|---|---|
| **Backgrounds** | Aurora, Noise Mesh, Grid Pattern, Beams, Particle Field, Wave, Dot Grid, Gradient Mesh |
| **UI** | Badge, Avatar, Tooltip, Toast, Modal, Drawer, Tabs, Accordion, Stepper, Progress Bar, Kbd, Tag |
| **Buttons** | Magnetic, Liquid, Spotlight, Glitch, Ripple, Creepy |
| **Cards** | Tilt, Spotlight, Glass, Flip, Magnetic |
| **Forms** | Floating Input, Animated Checkbox, OTP Input, Search Bar, Password Input, Toggle, Slider, Select, Textarea, File Upload, Color Picker |
| **Navigation** | Breadcrumb, Pagination, Bottom Nav, Nav Menu, Command Menu |
| **Feedback** | Skeleton, Loading Dots, Loading Spinner, Empty State, Success State, Error State |
| **Data Display** | Stat Card, Timeline, Table, Code Snippet, Callout |
| **Text** | Scramble Text, Reveal on Scroll, Gradient Text, Typing Text, Split Text Reveal, Text Pressure |
| **Scroll** | Scroll Progress, Parallax Section, Sticky Reveal |
| **GSAP** | Stagger Reveal, Counter Animation, Path Draw, Text Scrub |
| **Effects** | Cursor Follower, Ripple Effect, Magnetic Area, Glitch Image, Particle Burst, Logo Ticker |

---

## Getting started

```bash
git clone git@github.com:Goschad/craft-ui.git
cd craft-ui
npm install
npm run dev
```

Open `http://localhost:3000`, browse components, copy the source.

**Core dependencies** you'll need in the target project:

```bash
npm install framer-motion gsap
```

All components assume Tailwind CSS and a dark background (`#09090b`). Light theme is not supported.

---

## Usage pattern

Components are self-contained — no global providers, no context required (except the ones that explicitly say so). Drop the file into your project and import it.

```tsx
import { MagneticButton } from "@/components/MagneticButton"

<MagneticButton strength={0.4}>
  Hover me
</MagneticButton>
```

---

## Roadmap

- [ ] Backend utilities — auth helpers, API route patterns, rate limiting, middleware
- [ ] Claude skills — structured prompts, tool definitions, agent composition patterns
- [ ] Light theme variants for UI components

---

Personal use. No versioning, no guarantees, no support.

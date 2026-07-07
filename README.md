# 🌿 Nature+ | Carbon-Negative Infrastructure

A premium, modern, and fully responsive landing page for **Nature+**, a sustainable technology brand converting low-value plastic and industrial waste into high-performance, carbon-negative paving materials.

Built using **React (TypeScript)**, **Tailwind CSS v4**, and **Lucide React**.

---

## 🚀 Key Highlights & Showcase

| Feature                       | Description                                                                                                                                    | Highlight                          |
| :---------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------- |
| **Modern Aesthetics**         | Dark forest theme (`#0C2118`) blended with smooth gradients, lime-green accents (`#A9E065`), and the elegant geometric Google Font **Outfit**. | premium-grade UI design            |
| **Interactive Solution Rail** | Stateful step tracker mapping the stages of waste transformation. Auto-rotates, pauses on mouse hover, and updates captions.                   | stateful React component           |
| **Morphing SVG Blob**         | Dynamic SVG path coordinates morphing live to represent material changes from irregular waste to uniform blocks.                               | smooth CSS path transitions        |
| **Responsive Bento Layouts**  | Product ranges showcased inside a dynamic Bento Grid that wraps into single/double column tiles on smaller screens.                            | mobile-first wrap                  |
| **Scroll-Reveal Animations**  | Elements fade in and slide up gracefully as the user scrolls, boosting engagement.                                                             | custom `IntersectionObserver` wrap |
| **Accessible Contrast**       | Deep green and pure white/zinc opacity combinations ensuring clean WCAG-compliant legibility on all devices.                                   | white/zinc text overlays           |

---

## 🎨 Visual Preview

> [!NOTE]

```
┌────────────────────────────────────────────────────────┐
│  Nature+   [Technology] [Products] [Impact]  [Book Now]│ (Header - Sticky Blur)
├────────────────────────────────────────────────────────┤
│                                                        │
│             BUILDING CARBON-NEGATIVE                   │
│                  INFRASTRUCTURE.                       │ (Hero - Dynamic SVG)
│                                                        │
│     [ Explore Products ]    [ See Our Impact ]         │
│                                                        │
│   ┌──────────────┬──────────────┬──────────────┐       │
│   │ 12,400+ Tons │   8.2L+ SqFt │ 9,600+ Cons. │       │ (Floating Stats)
└───┴──────────────┴──────────────┴──────────────┴───────┘
```

---

## ⚙️ Tech Stack & Dependencies

- **Core Framework**: React 19 (TypeScript)
- **Styling**: Tailwind CSS v4 (configured via `@tailwindcss/vite` and `@theme` parameters in `index.css`)
- **Icons**: Lucide React
- **Animations**: CSS `@keyframes`, Intersection Observer, and standard CSS SVG transitions
- **Bundler & Tooling**: Vite 8, ESLint 10

---

## 📁 Component Architecture

The project is structured with highly modular, isolated components under [src/components/](file:///Users/arvindm/Desktop/arvind/projects/nature-plus/src/components/):

```mermaid
graph TD
  App --> Header
  App --> Hero
  App --> Marquee
  App --> Problem
  App --> Solution
  App --> Impact
  App --> Products
  App --> WhyChoose
  App --> Industries
  App --> Technology
  App --> Projects
  App --> Awards
  App --> Testimonials
  App --> CTA
  App --> Footer
```

- **[Header.tsx](file:///Users/arvindm/Desktop/arvind/projects/nature-plus/src/components/Header.tsx)**: Contains the navigation logo, links, and responsive hamburger drawer toggle.
- **[Solution.tsx](file:///Users/arvindm/Desktop/arvind/projects/nature-plus/src/components/Solution.tsx)**: Houses the interactive process steps and stateful morphing SVG blob.
- **[Reveal.tsx](file:///Users/arvindm/Desktop/arvind/projects/nature-plus/src/components/Reveal.tsx)**: Lightweight reusable wrapper component that handles triggering scroll-reveal fade-ins natively.
- **[Footer.tsx](file:///Users/arvindm/Desktop/arvind/projects/nature-plus/src/components/Footer.tsx)**: Fully updated with updated brand directories, socials, and contact endpoints.

---

## 🛠️ Development & Commands

### 1. Installation

Install project dependencies:

```bash
npm install
```

### 2. Run Locally

Launch the hot-reloading Vite local development server:

```bash
npm run dev
```

_Vite will host the preview at `http://localhost:5173/`._

### 3. Verification & Code Quality

Verify syntax compilation and TypeScript rule conformance:

```bash
npm run lint
```

### 4. Build for Production

Bundle optimized production assets into `dist/`:

```bash
npm run build
```

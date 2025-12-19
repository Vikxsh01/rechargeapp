# Design System Styling Blueprint
## Desktop-First Mobile Recharge Platform

**Focus: Visual polish, layout spacing, typography, colors, shadows, glass effects, animations, and design rules.**

---

## 1️⃣ COLOR SYSTEM (Jio-inspired, Web-Optimized)

### Primary Brand Colors
```css
--color-brand-primary: #0B5BE6        /* Main brand blue */
--color-brand-primary-dark: #0043A9   /* Darker blue for hover/active */
--color-brand-primary-light: #E5F0FF  /* Light blue for backgrounds */
```

**Usage:**
- Primary buttons, links, active states
- Brand accents, highlights
- Interactive elements

### Secondary Colors
```css
--color-brand-accent: #1EA5FC        /* Accent blue */
--color-brand-accent-light: #DDF5FF   /* Light accent background */
```

**Usage:**
- Secondary actions
- Gradient accents
- Subtle highlights

### Status Colors
```css
--color-success: #16A34A    /* Green for success states */
--color-warning: #F59E0B   /* Amber for warnings */
--color-danger: #DC2626     /* Red for errors */
```

**Usage:**
- Transaction status badges
- Form validation states
- Alert messages

### Grayscale Palette
```css
gray-950: #030712  /* Darkest - backgrounds */
gray-900: #111827  /* Dark - cards in dark mode */
gray-800: #1F2937
gray-700: #374151  /* Text - secondary */
gray-600: #4B5563  /* Text - muted */
gray-500: #6B7280  /* Borders - subtle */
gray-400: #9CA3AF  /* Disabled states */
gray-300: #D1D5DB  /* Borders */
gray-200: #E5E7EB  /* Dividers */
gray-100: #F3F4F6  /* Backgrounds - light */
gray-50: #F9FAFB   /* Backgrounds - lightest */
```

**Usage:**
- Text hierarchy (900 → 50)
- Background layers
- Borders and dividers
- Disabled states

---

## 2️⃣ TYPOGRAPHY SYSTEM (Desktop-first)

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Helvetica Neue', Arial, sans-serif;
```

### Type Scale

| Element | Size | Line Height | Weight | Letter Spacing | Usage |
|---------|------|-------------|--------|----------------|-------|
| H1 | 42px | 1.2 | 700 | -0.02em | Page titles, hero headings |
| H2 | 32px | 1.2 | 700 | -0.01em | Section headings |
| H3 | 28px | 1.2 | 600 | -0.01em | Subsection headings |
| H4 | 24px | 1.3 | 600 | 0 | Card titles, labels |
| Body Large | 18px | 1.5 | 400 | 0 | Important body text |
| Body | 16px | 1.5 | 400 | 0 | Default body text |
| Caption | 14px | 1.5 | 400 | 0 | Secondary text, hints |
| Small | 12px | 1.4 | 400 | 0.01em | Fine print, timestamps |

### Typography Rules

**Headings:**
- Use negative letter spacing for visual tightness
- Line height: 1.2 for headings (compact)
- Bold (700) for H1/H2, Semibold (600) for H3/H4

**Body Text:**
- Line height: 1.5 for readability
- Neutral letter spacing
- Regular weight (400) for body, Medium (500) for emphasis

**Text Colors:**
- Primary text: `text-gray-900` (light mode) / `text-gray-100` (dark mode)
- Secondary text: `text-gray-600` / `text-gray-400`
- Muted text: `text-gray-500` / `text-gray-500`
- Brand text: `text-brand-primary`

---

## 3️⃣ SPACING & LAYOUT RULES

### Container System
```css
.desktop-container {
  max-width: 1440px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;   /* 24px */
  padding-right: 1.5rem;
}

/* XL screens */
@media (min-width: 1280px) {
  padding-left: 2rem;      /* 32px */
  padding-right: 2rem;
}
```

### Spacing Tokens
```css
--space-sm: 8px    /* Tight spacing, icons */
--space-md: 16px   /* Standard spacing */
--space-lg: 24px   /* Section spacing */
--space-xl: 32px   /* Large section spacing */
--space-2xl: 48px  /* Extra large spacing */
--space-3xl: 64px  /* Hero spacing */
```

### Grid System

**12-Column Grid (Default Pages):**
```css
grid-cols-12
gap-6  /* 24px standard gap */
```

**Card Grids:**
```css
/* 3 columns */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

/* 4 columns */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
```

**Sidebar Widths:**
```css
w-64  /* 256px - Standard sidebar */
w-72  /* 288px - Wide sidebar */
w-20  /* 80px - Collapsed sidebar */
```

### Section Spacing
```css
.section-spacing {
  padding-top: 3rem;      /* 48px */
  padding-bottom: 3rem;
}

@media (min-width: 1024px) {
  padding-top: 4rem;      /* 64px */
  padding-bottom: 4rem;
}

@media (min-width: 1280px) {
  padding-top: 5rem;      /* 80px */
  padding-bottom: 5rem;
}
```

---

## 4️⃣ CARD STYLE & SURFACE DESIGN

### Card Base Style
```css
.card-base {
  background: white;
  border-radius: 1rem;              /* rounded-xl */
  padding: 1.5rem;                  /* p-6 */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(229, 231, 235, 0.6);
  transition: all 200ms;
}
```

### Card Hover State
```css
.card-hover {
  /* On hover: */
  transform: translateY(-4px);       /* -translate-y-1 */
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  border-color: rgba(11, 91, 230, 0.2);
}
```

### Card Active State
```css
/* On click/active: */
transform: translateY(1px) scale(0.98);
```

### Card Variants

**Glass Card:**
```css
.card-glass {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}
```

**Elevated Card:**
```css
box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
```

---

## 5️⃣ BUTTON STYLE SYSTEM

### Primary Button
```css
.btn-primary {
  background: #0B5BE6;
  color: white;
  height: 44px;                      /* h-11 */
  padding: 0 1.5rem;                 /* px-6 */
  border-radius: 0.75rem;            /* rounded-lg */
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(11, 91, 230, 0.2);
  transition: all 200ms;
}

/* Hover */
background: #0043A9;
box-shadow: 0 4px 12px rgba(11, 91, 230, 0.3);

/* Active */
transform: scale(0.98);
```

### Secondary Button
```css
.btn-secondary {
  border: 2px solid #0B5BE6;
  color: #0B5BE6;
  background: white;
  height: 44px;
  padding: 0 1.5rem;
  border-radius: 0.75rem;
  font-weight: 500;
  transition: all 200ms;
}

/* Hover */
background: #E5F0FF;
```

### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: #374151;
  height: 44px;
  padding: 0 1.5rem;
  border-radius: 0.75rem;
  transition: all 200ms;
}

/* Hover */
background: #F3F4F6;
```

### Button Animations
- **Hover:** Brighten by 3-5%
- **Active/Tap:** Scale to 0.98 with spring animation
- **Transition:** 200ms ease-out

---

## 6️⃣ TABLE & DESKTOP LIST STYLING

### Table Base
```css
.table-base {
  width: 100%;
  border-collapse: collapse;
}
```

### Table Header
```css
.table-header {
  background: #F9FAFB;
  border-bottom: 1px solid #E5E7EB;
  position: sticky;
  top: 0;
  z-index: 10;
}

.table-header-cell {
  padding: 0.75rem 1rem;              /* px-4 py-3 */
  text-align: left;
  font-size: 0.875rem;               /* 14px */
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

### Table Rows
```css
.table-row {
  border-bottom: 1px solid #E5E7EB;
  height: 56px;                      /* h-14 */
  transition: background-color 150ms;
}

/* Even rows */
.table-row-even {
  background: rgba(249, 250, 251, 0.5);
}

/* Hover */
.table-row:hover {
  background: #F9FAFB;
}
```

### Table Cells
```css
.table-cell {
  padding: 0.875rem 1rem;           /* px-4 py-3.5 */
  font-size: 16px;
  color: #111827;
}
```

---

## 7️⃣ FORM INPUT STYLING

### Input Base
```css
.input-base {
  width: 100%;
  padding: 0.625rem 1rem;            /* py-2.5 px-4 */
  border: 1px solid #D1D5DB;
  border-radius: 0.75rem;            /* rounded-lg */
  background: white;
  color: #111827;
  font-size: 16px;
  transition: all 200ms;
}

/* Placeholder */
::placeholder {
  color: #9CA3AF;
}

/* Focus */
.input-base:focus {
  outline: none;
  ring: 2px;
  ring-color: rgba(11, 91, 230, 0.4);
  border-color: transparent;
}
```

### Input Error State
```css
.input-error {
  border-color: #DC2626;
}

.input-error:focus {
  ring-color: rgba(220, 38, 38, 0.4);
}
```

### Select/Dropdown
```css
/* Same as input-base */
/* Plus: */
appearance: none;
background-image: url("data:image/svg+xml..."); /* Custom arrow */
background-position: right 0.75rem center;
background-repeat: no-repeat;
padding-right: 2.5rem;
```

---

## 8️⃣ EFFECTS: Glass, Blur, Shadows

### Glass Panels
```css
.glass-panel {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}
```

**Usage:**
- Sticky headers
- Floating widgets
- Overlay panels

### Shadow System

**Card Shadow (Primary):**
```css
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
```

**Card Hover Shadow:**
```css
box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
```

**Modal Shadow:**
```css
box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
```

**Soft Shadow:**
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
```

**Header Shadow:**
```css
box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
```

### Border Style
```css
/* Soft border aesthetic */
border: 1px solid rgba(229, 231, 235, 0.6);

/* Dark mode */
border: 1px solid rgba(55, 65, 81, 0.6);
```

---

## 9️⃣ MOTION & MICRO-INTERACTIONS

### Page Transitions
```css
/* Fade in + slight slide */
animation: fade-in 0.25s ease-out;

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Card Hover Animation
```css
/* Framer Motion */
whileHover={{
  scale: 1.02,
  y: -4,
  transition: { duration: 0.2 }
}}
```

### Modal Animation
```css
/* Drop-in with scale-up */
initial={{ opacity: 0, scale: 0.95, y: 20 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 20 }}
transition={{ duration: 0.2, ease: "easeOut" }}

/* Backdrop fade */
backdrop: rgba(0, 0, 0, 0.4) with blur
```

### Tabs Animation
```css
/* Sliding underline bar */
position: relative;

.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background: #0B5BE6;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Button Animations
```css
/* Tap: Spring bounce */
active: {
  scale: 0.98,
  transition: {
    type: "spring",
    stiffness: 400,
    damping: 17
  }
}

/* Hover: Brighten 3-5% */
hover: {
  filter: brightness(1.05),
  transition: { duration: 0.2 }
}
```

### Loading States

**Shimmer Skeleton:**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    #F3F4F6 0%,
    #E5E7EB 50%,
    #F3F4F6 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

**Pulse Loader:**
```css
.pulse-loader {
  animation: pulse-soft 2s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

---

## 🔟 DESKTOP NAVIGATION STYLING

### Sidebar
```css
.sidebar-base {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 256px;                      /* w-64 */
  background: white;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.08);
  transition: all 300ms;
  z-index: 40;
}
```

### Sidebar Menu Item
```css
.sidebar-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  color: #374151;
  transition: all 200ms;
}

.sidebar-item:hover {
  background: #F3F4F6;
}
```

### Active Menu Item
```css
.sidebar-item-active {
  background: #E5F0FF;
  color: #0B5BE6;
  font-weight: 500;
  border-left: 4px solid #0B5BE6;
}
```

### Header
```css
.header-base {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(229, 231, 235, 0.6);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 30;
}
```

---

## 1️⃣1️⃣ DARK MODE STYLING

### Color Mapping

| Light Mode | Dark Mode | Usage |
|------------|-----------|-------|
| `bg-white` | `bg-gray-900` | Cards, surfaces |
| `bg-gray-50` | `bg-gray-950` | Page background |
| `text-gray-900` | `text-gray-100` | Primary text |
| `text-gray-600` | `text-gray-400` | Secondary text |
| `border-gray-200` | `border-gray-800` | Borders |
| `bg-gray-100` | `bg-gray-800` | Hover states |

### Brand Colors
- **Brand blues remain the same** in dark mode
- Use lighter tints for better contrast

### Dark Mode Rules
```css
.dark {
  background: #030712;               /* gray-950 */
  color: #F9FAFB;                    /* gray-50 */
}

.dark .card-base {
  background: #111827;                /* gray-900 */
  border-color: #1F2937;              /* gray-800 */
}

.dark .input-base {
  background: #111827;
  border-color: #374151;              /* gray-700 */
  color: #F9FAFB;
}

.dark .glass-panel {
  background: rgba(17, 24, 39, 0.8);
  border-color: rgba(55, 65, 81, 0.6);
}
```

---

## 📐 DESIGN RULES SUMMARY

### Spacing Rules
1. **Vertical spacing:** Minimum 24px between sections
2. **Card padding:** 24px (p-6) standard, 32px (p-8) for large cards
3. **Container padding:** 24px mobile, 32px desktop
4. **Grid gaps:** 24px (gap-6) standard

### Typography Rules
1. **Headings:** Use negative letter spacing
2. **Body:** Line height 1.5 for readability
3. **Hierarchy:** Clear size/weight differentiation
4. **Contrast:** WCAG AA compliant (4.5:1 minimum)

### Color Rules
1. **Primary actions:** Brand blue (#0B5BE6)
2. **Success:** Green (#16A34A)
3. **Warning:** Amber (#F59E0B)
4. **Danger:** Red (#DC2626)
5. **Neutrals:** Use grayscale for text/backgrounds

### Shadow Rules
1. **Cards:** Soft shadow (0.08 opacity)
2. **Hover:** Deeper shadow (0.12 opacity)
3. **Modals:** Large shadow (0.15 opacity)
4. **Headers:** Subtle shadow (0.06 opacity)

### Animation Rules
1. **Duration:** 200ms standard, 300ms for complex
2. **Easing:** ease-out for most, spring for buttons
3. **Subtle:** Avoid excessive motion
4. **Purposeful:** Every animation has a reason

### Border Rules
1. **Soft borders:** 60% opacity for subtlety
2. **Radius:** 0.75rem (lg) standard, 1rem (xl) for cards
3. **Width:** 1px standard, 2px for emphasis

### Glass Effect Rules
1. **Backdrop blur:** 12px (md) standard
2. **Background:** 60% white opacity
3. **Border:** 20% white opacity
4. **Use sparingly:** Headers, floating widgets only

---

## 🎨 VISUAL POLISH CHECKLIST

- [ ] Consistent spacing (24px grid)
- [ ] Proper typography hierarchy
- [ ] Brand colors applied correctly
- [ ] Shadows create depth hierarchy
- [ ] Hover states on all interactive elements
- [ ] Smooth transitions (200ms)
- [ ] Focus states visible
- [ ] Loading states (skeleton/pulse)
- [ ] Error states (red borders/text)
- [ ] Success states (green accents)
- [ ] Dark mode support
- [ ] Glass effects where appropriate
- [ ] Responsive breakpoints respected
- [ ] Print styles considered

---

**End of Design System Styling Blueprint**


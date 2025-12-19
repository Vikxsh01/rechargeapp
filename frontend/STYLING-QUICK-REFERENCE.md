# Styling Quick Reference Guide

## 🎨 Color Classes

### Brand Colors
```jsx
bg-brand-primary          // #0B5BE6
bg-brand-primary-dark     // #0043A9
bg-brand-primary-light   // #E5F0FF
bg-brand-accent          // #1EA5FC
bg-brand-accent-light    // #DDF5FF
text-brand-primary       // Brand blue text
```

### Status Colors
```jsx
bg-success text-white     // Green
bg-warning text-white     // Amber
bg-danger text-white      // Red
```

### Grayscale
```jsx
bg-gray-50 through bg-gray-950
text-gray-900             // Primary text
text-gray-600             // Secondary text
text-gray-400             // Muted text
```

---

## 📐 Typography Classes

```jsx
<h1 className="text-h1">        // 42px, bold
<h2 className="text-h2">        // 32px, bold
<h3 className="text-h3">        // 28px, semibold
<h4 className="text-h4">        // 24px, semibold
<p className="text-body-lg">    // 18px
<p className="text-body">       // 16px
<span className="text-caption"> // 14px
<span className="text-small">   // 12px
```

---

## 📦 Card Classes

```jsx
<div className="card-base">           // Standard card
<div className="card-hover">         // Card with hover lift
<div className="card-glass">         // Glass effect card
```

---

## 🔘 Button Classes

```jsx
<button className="btn-primary">     // Primary blue button
<button className="btn-secondary">   // Outlined button
<button className="btn-ghost">      // Transparent button
```

---

## 📝 Input Classes

```jsx
<input className="input-base" />     // Standard input
<input className="input-error" />    // Error state input
```

---

## 📊 Table Classes

```jsx
<table className="table-base">
  <thead className="table-header">
    <th className="table-header-cell">Header</th>
  </thead>
  <tbody>
    <tr className="table-row">
      <td className="table-cell">Data</td>
    </tr>
  </tbody>
</table>
```

---

## 🎭 Layout Classes

```jsx
<div className="desktop-container">   // Max 1440px, centered
<div className="section-spacing">    // Vertical section padding
<div className="grid-cards">         // 4-column card grid
<div className="grid-cards-3">      // 3-column card grid
```

---

## ✨ Effect Classes

```jsx
<div className="glass-panel">        // Glass effect
<span className="text-gradient-blue"> // Gradient text
<div className="skeleton">           // Loading skeleton
<div className="shimmer">           // Shimmer effect
```

---

## 🎬 Animation Classes

```jsx
<div className="animate-fade-in">        // Fade in
<div className="animate-slide-in-right"> // Slide from right
<div className="animate-scale-in">      // Scale in
<div className="animate-pulse-soft">    // Soft pulse
```

---

## 🌓 Dark Mode

```jsx
// Add 'dark' class to root element
<html className="dark">
  {/* All components adapt automatically */}
</html>
```

---

## 📏 Spacing Utilities

```jsx
// Padding
p-6          // 24px (card padding)
p-8          // 32px (large card padding)
px-4 py-2.5  // Input padding

// Margins
mb-6         // 24px bottom margin
mt-8         // 32px top margin

// Gaps
gap-6        // 24px grid gap (standard)
gap-4        // 16px tight gap
```

---

## 🎨 Shadow Classes

```jsx
shadow-card          // Card shadow
shadow-card-hover    // Hover card shadow
shadow-modal         // Modal shadow
shadow-header        // Header shadow
shadow-soft          // Soft shadow
```

---

## 🎯 Gradient Classes

```jsx
bg-gradient-blue     // Primary gradient
bg-gradient-accent   // Accent gradient
bg-gradient-primary  // Brand gradient
```

---

## 📱 Responsive Breakpoints

```jsx
sm:  640px   // Small tablets
md:  768px   // Tablets
lg:  1024px  // Small laptops
xl:  1280px  // Laptops
2xl: 1536px  // Desktop (1440px max container)
```

---

## 🎨 Common Patterns

### Card with Hover
```jsx
<div className="card-hover">
  <h4 className="text-h4 mb-4">Title</h4>
  <p className="text-body text-gray-600">Content</p>
</div>
```

### Primary Button
```jsx
<button className="btn-primary px-6 py-3">
  Click Me
</button>
```

### Input with Label
```jsx
<label className="block text-sm font-medium text-gray-700 mb-2">
  Email
</label>
<input className="input-base" type="email" />
```

### Glass Header
```jsx
<header className="header-base">
  {/* Content */}
</header>
```

### Sidebar Item
```jsx
<a className="sidebar-item">
  <Icon />
  <span>Menu Item</span>
</a>
```

### Active Sidebar Item
```jsx
<a className="sidebar-item-active">
  <Icon />
  <span>Active Item</span>
</a>
```

---

## 🚀 Framer Motion Patterns

### Page Transition
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25 }}
>
  {/* Content */}
</motion.div>
```

### Card Hover
```jsx
<motion.div
  whileHover={{ scale: 1.02, y: -4 }}
  transition={{ duration: 0.2 }}
  className="card-hover"
>
  {/* Content */}
</motion.div>
```

### Button Tap
```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="btn-primary"
>
  Click
</motion.button>
```

---

## ✅ Best Practices

1. **Use design tokens** - Don't hardcode colors/spacing
2. **Consistent spacing** - Use 24px (gap-6) as standard
3. **Typography hierarchy** - Use text-h1 through text-caption
4. **Hover states** - Always add hover effects to interactive elements
5. **Focus states** - Ensure keyboard navigation is visible
6. **Dark mode** - Test components in both light and dark modes
7. **Animations** - Keep them subtle (200ms duration)
8. **Shadows** - Use shadow-card for depth hierarchy

---

**For complete details, see `design-system-styling.md`**


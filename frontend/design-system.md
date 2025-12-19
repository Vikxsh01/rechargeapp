# Design System

## Overview

RechargeHub uses a custom design system inspired by Jio's visual style, optimized for desktop-first experiences.

## Color Palette

### Primary Colors
```css
--brand-primary: #0B5BE6    /* Main brand blue */
--brand-light: #E5F0FF      /* Light blue background */
--brand-dark: #003C99       /* Dark blue accent */
```

### Neutral Colors
```css
--gray-50: #F9FAFB
--gray-100: #F3F4F6
--gray-200: #E5E7EB
--gray-300: #D1D5DB
--gray-600: #4B5563
--gray-700: #374151
--gray-900: #111827
```

### Semantic Colors
- **Success**: Green (`#10B981`)
- **Error**: Red (`#EF4444`)
- **Warning**: Yellow (`#F59E0B`)
- **Info**: Blue (`#3B82F6`)

## Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
             'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 
             'Droid Sans', 'Helvetica Neue', sans-serif;
```

### Type Scale
- **H1**: 3rem (48px) - Bold
- **H2**: 2.25rem (36px) - Bold
- **H3**: 1.875rem (30px) - Semibold
- **H4**: 1.5rem (24px) - Semibold
- **Body**: 1rem (16px) - Regular
- **Small**: 0.875rem (14px) - Regular
- **Caption**: 0.75rem (12px) - Regular

## Spacing System

Based on 4px base unit:

- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

## Component Styles

### Buttons

**Primary Button**
```jsx
<Button variant="primary" size="md">
  Click Me
</Button>
```

**Variants**:
- `primary`: Brand blue background
- `secondary`: Gray background
- `outline`: Transparent with border
- `ghost`: Transparent, hover background

**Sizes**:
- `sm`: Small (px-3 py-1.5)
- `md`: Medium (px-4 py-2)
- `lg`: Large (px-6 py-3)

### Cards

**Standard Card**
```jsx
<Card hover>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

**Properties**:
- Shadow: `0 4px 20px rgba(0,0,0,0.08)`
- Border radius: `1rem`
- Padding: `1.5rem`
- Hover: Lift effect with Framer Motion

### Input Fields

**Standard Input**
```jsx
<input className="px-4 py-2 border border-gray-300 rounded-lg 
                  focus:outline-none focus:ring-2 focus:ring-brand-primary" />
```

**States**:
- Default: Gray border
- Focus: Brand primary ring
- Error: Red border
- Disabled: Gray background, reduced opacity

## Layout System

### Container
- Max width: `1440px`
- Padding: `2rem` (desktop)
- Centered: `mx-auto`

### Grid System

**Plans Page**: 4 columns (desktop)
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
```

**Payments Page**: 2 columns
```jsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
```

**History Page**: Full width table

## Shadows

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 4px 6px rgba(0,0,0,0.1)
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1)
--shadow-card: 0 4px 20px rgba(0,0,0,0.08)
--shadow-xl: 0 20px 25px rgba(0,0,0,0.1)
```

## Border Radius

- **sm**: `0.25rem` (4px)
- **md**: `0.5rem` (8px)
- **lg**: `0.75rem` (12px)
- **xl**: `1rem` (16px)
- **full**: `9999px` (circular)

## Animations

### Framer Motion Presets

**Page Transition**
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

**Hover Lift**
```jsx
<motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
```

**Dialog Pop-up**
```jsx
<motion.div
  initial={{ opacity: 0, scale: 0.95, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.95, y: 20 }}
>
```

## Responsive Breakpoints

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

**Desktop-First**: Primary target is 1366px+

## Accessibility

- **Color Contrast**: WCAG AA compliant
- **Focus States**: Visible focus rings
- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Semantic HTML and ARIA labels
- **Touch Targets**: Minimum 44x44px on mobile

## Icons

Using **Lucide React** icon library:
- Consistent stroke width (2px)
- Size: 16px, 20px, 24px, 32px, 40px
- Color: Inherit from parent or brand primary

## Best Practices

1. **Consistency**: Use design system components
2. **Spacing**: Follow 4px base unit
3. **Colors**: Use semantic color tokens
4. **Typography**: Use defined type scale
5. **Animations**: Subtle and purposeful
6. **Responsive**: Mobile-first fallback, desktop-optimized


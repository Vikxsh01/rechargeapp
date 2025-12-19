# RechargeHub - Premium Mobile Recharge Platform

A desktop-first, production-ready mobile recharge web platform built with React, Vite, Tailwind CSS, and modern web technologies.

## 🚀 Features

- **Desktop-First Design**: Optimized for laptop and desktop screens (1366px+)
- **Mobile Recharge**: Instant mobile number recharge with operator detection
- **DTH Recharge**: Support for DTH connections
- **Plan Explorer**: Browse and compare recharge plans
- **Transaction History**: Complete transaction management with filtering
- **Secure Payments**: Multiple payment methods support
- **User Dashboard**: Profile management and settings
- **Support Center**: FAQs and ticket system

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - UI component library (Radix UI primitives)
- **Framer Motion** - Animation library
- **Zustand** - State management
- **Axios** - HTTP client

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── assets/           # Images, logos, icons
├── components/
│   ├── ui/          # Reusable UI components (Button, Card, Dialog, etc.)
│   ├── layout/      # Layout components (Sidebar, HeaderBar)
│   ├── recharge/    # Recharge-specific components
│   └── payments/    # Payment UI components
├── pages/           # Route pages
├── layouts/         # Page-level layout wrappers
├── stores/          # Zustand state stores
├── services/        # API service layer
├── utils/           # Helper functions
├── config/          # Constants and configuration
└── styles/          # Global styles
```

## 🎨 Design System

### Colors
- **Primary**: `#0B5BE6` (Brand Blue)
- **Light**: `#E5F0FF` (Light Blue)
- **Dark**: `#003C99` (Dark Blue)

### Typography
- Font Family: System fonts (San Francisco, Segoe UI, etc.)
- Headings: Bold, large sizes for desktop
- Body: Regular weight, optimized readability

### Spacing
- Desktop-first spacing with generous padding
- Max-width container: 1440px
- Grid layouts: 3-4 columns for plans, 2 columns for payments

## 🚦 Routes

- `/` - Landing page
- `/recharge/mobile` - Mobile recharge
- `/recharge/dth` - DTH recharge
- `/plans` - Browse plans
- `/payments` - Payment methods
- `/payments/checkout` - Checkout page
- `/history` - Transaction history
- `/profile` - User profile
- `/support` - Support center
- `/auth/login` - Login page
- `/auth/signup` - Signup page

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=https://api.rechargehub.com/v1
```

### Tailwind Configuration

Custom theme extends Tailwind with brand colors, custom shadows, and desktop-optimized spacing.

## 📱 Responsive Design

While optimized for desktop (1366px+), the platform is responsive and works on:
- Desktop: 1440px+ (primary target)
- Laptop: 1366px - 1440px
- Tablet: 768px - 1366px
- Mobile: < 768px (responsive fallback)

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test
```

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


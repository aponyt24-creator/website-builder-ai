# BLACKFRAME

A modern Next.js 14 App Router project with TypeScript, Tailwind CSS, and production-grade tooling.

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
npm run start
```

## Development Scripts

- **`npm run dev`** - Start the development server
- **`npm run build`** - Build the application for production
- **`npm run start`** - Start the production server
- **`npm run lint`** - Run ESLint to check code quality

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout with font configuration
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles with BLACKFRAME design tokens
├── components/           # Reusable React components
├── hooks/                # Custom React hooks (animations, etc.)
├── lib/                  # Utility functions and constants
├── data/                 # Static data and configurations
├── public/               # Static assets
├── .eslintrc.json        # ESLint configuration
├── .prettierrc            # Prettier configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.mjs    # PostCSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Design System

### Colors

The project uses a dark-only color palette optimized for OLED displays:

- **Background**: `#050505` (pure black, OLED friendly)
- **Foreground**: `#ffffff` (white text)
- **Grays**: Comprehensive gray scale from 100 to 900

All colors are defined as CSS custom properties in `app/globals.css` and exposed via Tailwind CSS.

### Typography

- **Font**: Inter (loaded via `next/font/google`)
- **Headings**: 500–600 weight
- **Body**: 400 weight (regular)
- **Font Sizes**: Comprehensive scale from 1.25rem to 3.75rem

### Spacing

Responsive spacing tokens with mobile-first approach:
- `xs`: 0.5rem
- `sm`: 1rem
- `md`: 1.5rem
- `lg`: 2rem
- `xl`: 2.5rem
- `2xl`: 3rem
- `3xl`: 4rem

### Max Width

Max container width is set to 1440px for desktop layouts.

## Features

### Included Libraries

- **Next.js 14**: Latest Next.js with App Router
- **React 19**: Latest React version
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **GSAP + ScrollTrigger**: Advanced animations and scroll effects
- **Spline React**: 3D object integration
- **Embla Carousel**: Lightweight carousel component
- **clsx**: Utility for conditionally joining classnames

### Global Styles

- Dark-only background (#050505)
- OLED-friendly text rendering with optimized antialiasing
- Grain overlay utility (`.grain` class)
- Base typography with proper font weights and sizes
- Smooth scroll behavior

## Code Quality

The project includes:
- **ESLint** with `eslint-config-next` for Next.js-specific rules
- **Prettier** for consistent code formatting
- **TypeScript** strict mode for type safety

Run linting:
```bash
npm run lint
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/gsap/)

## License

This project is open source and available under the MIT License.

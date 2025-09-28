# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a modern Next.js 15 portfolio project built with TypeScript, utilizing the App Router architecture with Shadcn/UI components and modern development tools. The project uses PNPM as the package manager.

## Available Scripts

```bash
# Development with Turbopack (faster builds)
npm run dev

# Production build with Turbopack
npm run build

# Production server
npm run start

# Code linting
npm run lint
```

## Architecture & Structure

### Key Dependencies
- **Next.js 15.5.4** with App Router support
- **React 19.1.0** with TypeScript
- **Tailwind CSS v4** with modern inline @theme configuration
- **Shadcn/UI** component library with "new-york" style
- **Motion** for animations (Framer Motion)
- **ESLint** with Next.js and TypeScript rules

### Directory Structure
```
app/          # Next.js App Router pages and layouts
components/   # Reusable UI components (Shadcn/UI ready)
lib/          # Utility functions and helpers
public/       # Static assets
```

### Configuration Highlights

#### Tailwind CSS v4
- Uses modern inline @theme configuration
- Built-in dark mode support with CSS variables
- Shadcn/UI design tokens integrated

#### Shadcn/UI Setup
- Components registry configured
- Path aliases: `@/components/*`, `@/lib/*`
- React Server Components enabled
- MagicUI registry integration available

#### TypeScript Configuration
- Strict mode enabled
- Path alias: `@/*` pointing to root
- ES2017 target with Next.js plugin

## Development Guidelines

### Adding Shadcn/UI Components
```bash
npx shadcn@latest add [component-name]
```

### Path Aliases
- `@/components/*` → `./components/*`
- `@/lib/*` → `./lib/*`
- `@/*` → `./*` (root directory)

### Styling
- Use Tailwind CSS classes with theme variables
- Dark mode support built-in via CSS variables
- Component styling via CVA (Class Variance Authority)

### Current State
- ✅ Complete e-commerce frontend with shopping cart functionality
- ✅ Product catalog with 50 items (8 fixed, 42 generated via Faker.js)
- ✅ Home page with hero section, featured products, and categories
- ✅ Products listing page with advanced filtering and search
- ✅ Product detail pages with image galleries and related products
- ✅ Shopping cart with add/remove/update quantity functionality
- ✅ Responsive design with dark mode support
- ✅ Modern Next.js 15 with App Router and TypeScript
- ✅ Consistent data generation to prevent hydration errors

## Build & Deployment
- Uses Turbopack for faster development and production builds
- Standard Next.js build process
- ESLint configured for code quality
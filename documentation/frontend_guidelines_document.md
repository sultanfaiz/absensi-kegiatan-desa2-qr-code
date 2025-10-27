# Frontend Guideline Document

This document outlines the frontend architecture, design principles, and technologies used in the **absensi-kegiatan-desa2-qr-code** project. It’s written in everyday language to help everyone—from designers to new developers—understand how the frontend is built and organized.

## 1. Frontend Architecture

### Overview
We use Next.js (App Router) as our main framework, which combines server-side rendering (SSR), static site generation (SSG), and API routes in a single codebase. React is the UI library, and everything is written in TypeScript for type safety.

Key libraries and tools:
- **Next.js (App Router)**: Handles routing, layouts, and server components.
- **React**: Builds interactive UI components.
- **TypeScript**: Provides static types to catch errors early.
- **Tailwind CSS**: A utility-first CSS framework for rapid styling.
- **shadcn/ui**: Pre-built, accessible components that integrate with Tailwind.
- **next-themes**: Manages light/dark mode toggling.

### Scalability, Maintainability & Performance
- **Modular Structure**: We separate code into `/app`, `/components`, `/lib`, `/db`, and `/styles` folders so each area has a clear responsibility.
- **Server Components**: Use Next.js server components for data fetching and rendering, reducing client bundle size.
- **Type Safety**: TypeScript and Drizzle ORM schemas help avoid runtime errors and make refactoring safer.
- **Containerization**: Docker ensures every developer and environment runs the same code.

## 2. Design Principles

### Key Principles
1. **Usability**: Interfaces are straightforward—forms are clear, buttons are labeled, and navigation is intuitive.
2. **Accessibility (A11y)**: We use accessible form elements from shadcn/ui and add `aria-` attributes where needed.
3. **Responsiveness**: Layouts adapt to all screen sizes using Tailwind’s responsive utilities (`sm:`, `md:`, `lg:`).
4. **Consistency**: We follow a common style guide—same spacing, color usage, and component behavior.

### Applying the Principles
- **Forms**: Inputs and buttons have clear focus states and error messages.
- **Navigation**: Sidebar and header use landmarks (`<nav>`, `<header>`) and logical tab order.
- **Dark Mode**: Color choices ensure sufficient contrast in both light and dark themes.

## 3. Styling and Theming

### Styling Approach
- **Tailwind CSS**: Utility classes (e.g., `px-4`, `bg-primary`) speed up styling and enforce consistency.
- **CSS Methodology**: BEM-like naming within custom CSS files in `/styles` for global overrides.
- **Pre-processors**: None—Tailwind covers most needs.

### Theming
- Use **next-themes** to toggle between light and dark modes.
- Define theme tokens in `tailwind.config.ts` under `theme.extend.colors`.
- Global CSS files (`styles/globals.css`, `styles/theme.css`) set base styles and theme variables.

### Visual Style
- **Style**: Modern flat design with subtle glassmorphism on cards—semi-transparent backgrounds with light blur.
- **Font**: Inter (a clean, modern sans-serif) loaded via Google Fonts.
- **Color Palette**:
  - Primary: #4F46E5 (indigo)
  - Secondary: #10B981 (emerald)
  - Accent: #F59E0B (amber)
  - Background Light: #F3F4F6
  - Background Dark: #111827
  - Surface Light: rgba(255, 255, 255, 0.8)
  - Surface Dark: rgba(31, 41, 55, 0.8)
  - Text Light: #1F2937
  - Text Dark: #F9FAFB

## 4. Component Structure

### Organization
- `/app`: Next.js routes and layouts (server components by default).
- `/components`: Reusable React components (client components marked with `"use client"`).
  - `/components/ui`: shadcn/ui components (Button, Input, Label, Form).
  - `/components/auth-buttons.tsx`: Sign-in, sign-up, sign-out buttons.
  - `/components/site-header.tsx`, `/components/app-sidebar.tsx`: Layout helpers.
  - `/components/theme-toggle.tsx`: Light/dark switch.

### Benefits of Component-Based Architecture
- **Reusability**: Write a component once and use it across pages.
- **Maintainability**: Bugs and updates are localized.
- **Testability**: Components can be tested in isolation.

## 5. State Management

We rely on a mix of built-in React state/hooks and library-specific contexts:
- **Authentication State**: Managed by Better Auth’s React hooks (`useSession`).
- **Theme State**: Managed by `next-themes` context.
- **Local UI State**: Component-level state with `useState` and `useEffect`. For example, form inputs and loading indicators.

For more complex data needs (e.g., attendance lists, activity details), we plan to integrate a data-fetching library like SWR or React Query.

## 6. Routing and Navigation

### Routing
- **Next.js App Router** handles all routing through the `/app` directory.
- **Layouts**: `app/layout.tsx` wraps every page with global providers and header/sidebar.
- **Nested Routes**: `app/dashboard/layout.tsx` provides a sub-layout for all `/dashboard/*` pages.

### Navigation Flow
1. **Landing Page** (`/`): Public entry point with links to Sign In and Sign Up.
2. **Auth Pages** (`/sign-in`, `/sign-up`): Forms for user authentication.
3. **Protected Routes**: After login, users are redirected to `/dashboard`.
4. **Dashboard**: Main interface for attendance management (future real-time data, charts).

## 7. Performance Optimization

- **Server Components**: Render key parts on the server to reduce client JS.
- **Code Splitting**: Next.js automatically splits code by route. We can also use dynamic imports (`next/dynamic`) for heavy components like charts.
- **Image Optimization**: Use `next/image` for automatic resizing and lazy loading.
- **Asset Optimization**: Tailwind’s JIT mode purges unused CSS in production.

## 8. Testing and Quality Assurance

### Testing Strategies
1. **Unit Tests**: Test utility functions and isolated components using Jest and React Testing Library.
2. **Integration Tests**: Validate API routes and database interactions with tools like Jest or Vitest.
3. **End-to-End (E2E) Tests**: Simulate user journeys (sign-up, sign-in, QR scanning flow) with Cypress or Playwright.

### Tooling
- **Jest** (or **Vitest**) + **React Testing Library**: For unit and integration tests.
- **Cypress** or **Playwright**: For E2E test suites.
- **ESLint** + **Prettier**: Enforce code style and catch errors early.

## 9. Conclusion and Overall Frontend Summary

This frontend setup combines Next.js, React, and TypeScript with Tailwind CSS and shadcn/ui to deliver a scalable, maintainable, and user-friendly application. We follow clear design principles—usability, accessibility, and responsiveness—while embracing modern tooling for performance and reliability.

Key highlights:
- **Modular Architecture** with server and client components.
- **Flat & Glassmorphic Design** using a consistent color palette and Inter font.
- **Smooth Authentication** with Better Auth and protected routes.
- **Built for Growth**: Easy to add QR code scanning, data fetching, and advanced features.

With these guidelines, anyone can jump in, understand the setup, and contribute confidently to the project’s frontend.
# Tech Stack Document for `absensi-kegiatan-desa2-qr-code`

This document explains, in everyday language, the technology choices behind our village activity attendance app. It’s designed so anyone—technical or not—can understand why each tool or service was picked and what role it plays.

## 1. Frontend Technologies

We chose these tools to build a clean, responsive, and easy-to-use interface:

- **Next.js (App Router)**
  - A React-based framework that handles page routing, server-side rendering (SSR), and static site generation (SSG) in one package.
  - Gives fast page loads and smooth transitions.

- **TypeScript**
  - Adds simple type checking (think of it as labels on data) so we catch mistakes while coding, not after.
  - Improves code quality and makes future updates safer.

- **Tailwind CSS**
  - A utility-first styling tool: instead of writing long CSS files, we apply small, reusable styles directly in our components.
  - Speeds up design work and makes theme changes (like colors or spacing) quick and consistent.

- **shadcn/ui**
  - A set of ready-made React components (buttons, inputs, forms) that look good and are accessible.
  - We copy them into our code so we can fully customize them without touching an external package.

- **next-themes**
  - Manages light/dark mode automatically by storing the user’s preference and updating the page styles on the fly.

- **clsx & tailwind-merge** (via `cn` helper)
  - A tiny utility that helps combine and override CSS classes neatly, keeping our JSX clean.

## 2. Backend Technologies

These parts run behind the scenes to handle data, user accounts, and the logic of our app:

- **Next.js API Routes**
  - Let us define server-side endpoints (e.g., `/api/auth`) alongside our pages.
  - Simplifies deployments since frontend and backend live in one codebase.

- **Better Auth**
  - A managed service that handles sign-up, sign-in, session tokens, and password hashing for us.
  - Means we don’t have to write or maintain complex authentication logic.

- **PostgreSQL**
  - Our chosen relational database for storing users, sessions, and future tables like events and attendance records.
  - Known for reliability, advanced features, and data integrity.

- **Drizzle ORM**
  - A type-safe layer over PostgreSQL that lets us define tables and queries in code.
  - Ensures the database schema and our queries stay in sync, reducing runtime errors.

- **TypeScript (backend)**
  - Also used on the server side for consistent type checking across everything (API, database code, utility functions).

## 3. Infrastructure and Deployment

How we host, build, and release our application:

- **Docker & docker-compose**
  - Package the app and its database environment into containers, so every developer and server runs the same setup.
  - Removes the “but it works on my machine” headache.

- **Vercel**
  - The recommended platform to deploy Next.js apps with zero-configuration.
  - Provides automatic builds on each code push and global edge caching for speed.

- **Git & GitHub**
  - Version control system to track changes, collaborate with others, and roll back if needed.
  - GitHub hosts the code and can trigger builds (CI) on Vercel.

- **Prettier & ESLint**
  - Tools that format code consistently and catch common errors before they reach production.

## 4. Third-Party Integrations

We rely on a few external services to save development time and add robust features:

- **Better Auth**
  - Outsources sign-up, sign-in, session management, password resets, and security best practices.

- **Vercel**
  - Handles build pipelines, hosting, SSL certificates, and automatic rollbacks on failed deployments.

(*Future integrations might include SMS/email services for QR code delivery or analytics tools like Google Analytics.*)

## 5. Security and Performance Considerations

We’ve built in measures to keep data safe and the app fast:

Security:
- **Session Management**: Better Auth stores session tokens securely and refreshes them as needed.
- **Environment Variables**: Secrets (database URL, auth keys) live in a protected `.env` file, never in source code.
- **Type Safety**: Using TypeScript and Drizzle ORM catches many issues at build time rather than runtime.

Performance:
- **Server-Side Rendering (SSR) & Static Generation**: Next.js only sends the necessary JavaScript to the browser, speeding up page loads.
- **Edge Caching (Vercel)**: Frequently accessed pages are cached at points close to users around the world.
- **Tailwind’s Purge**: Removes unused CSS from our final bundle so styles load fast.

## 6. Conclusion and Overall Tech Stack Summary

Our stack is designed to be modern, reliable, and easy to maintain:

- **Next.js + TypeScript** for a unified and type-safe codebase across frontend and backend.
- **Tailwind CSS + shadcn/ui** for rapid, consistent styling and accessible components.
- **Better Auth** to handle secure user accounts without reinventing the wheel.
- **PostgreSQL + Drizzle ORM** for a robust, type-safe database layer.
- **Docker + Vercel** for smooth developer experiences and effortless deployments.

This combination ensures our attendance app is fast to use, secure by design, and ready to grow—whether adding QR code scanning, real-time data charts, or new user roles. The result is a solid foundation that balances developer productivity with a great end-user experience.
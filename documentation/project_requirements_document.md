# Project Requirements Document (PRD)

## 1. Project Overview

This project, **absensi-kegiatan-desa2-qr-code**, is a web application designed to simplify and secure the process of tracking attendance at village events or activities. By leveraging QR codes, it eliminates manual entry errors, speeds up check-in, and provides organizers with real-time attendance data. Users will sign up, log in, and access a dashboard where they can create events, generate unique QR codes for each event, and view attendance records.

The application is being built to modernize how small communities manage gatherings—from cultural festivals to town hall meetings—by replacing paper logs with a digital system. The key success criteria include: secure and reliable user authentication, seamless QR code generation and scanning, a responsive and accessible user interface (with light/dark mode), and stable performance under typical usage scenarios.

---

## 2. In-Scope vs. Out-of-Scope

### In-Scope (Version 1)
- Secure user sign-up and sign-in using Better Auth.
- Centralized dashboard showing upcoming events and attendance summaries.
- Ability for authorized users to create, edit, and delete events.
- QR code generation for each event, with downloadable/printable codes.
- Web-based QR code scanning via device camera to record attendance.
- PostgreSQL database models for users, events, and attendance records (using Drizzle ORM).
- Next.js API routes for Activities (CRUD) and Attendance (recording and retrieval).
- Light and dark mode toggle implemented with Tailwind CSS and next-themes.
- Containerization using Docker and configuration for local development.
- Basic error handling and input validation on forms.

### Out-of-Scope (Future Phases)
- Role-Based Access Control (e.g., organizer vs. attendee vs. admin).
- Email verification or password recovery flows.
- Advanced analytics and charts on attendance trends.
- Pagination, filtering, and sorting for large datasets.
- Native mobile application or offline QR scanning.
- Multi-language support.
- Automated end-to-end tests (Cypress/Playwright) and CI/CD pipelines.

---

## 3. User Flow

A new user lands on the application’s homepage and chooses to sign up. They provide an email, name, and password, which is validated and sent to the Better Auth API route. Upon successful registration, they are redirected to the sign-in page, log in, and gain access to the dashboard. At any point, they can toggle between light and dark modes via the theme switcher in the header.

Once authenticated, the user sees a sidebar with navigation links: Dashboard, Events, and Profile. On the **Events** page, they can click “Create Event,” fill in the event name, date, and description, and submit. The system generates a QR code for that event, which appears on the screen for download or printing. When attendees arrive, the user clicks “Scan QR,” activates the device camera, and each successful scan writes a new record in the attendance table. Back on the dashboard, the organizer views a table of recent events and attendee counts, with options to drill down into details.

---

## 4. Core Features

- **Authentication Module**: Sign-up, sign-in, and session management via Better Auth.  
- **Dashboard**: Summary of upcoming events, recent attendance logs, and quick links.  
- **Events CRUD**: Create, read, update, delete events with title, date, and description.  
- **QR Code Generation**: Generate unique QR codes per event using a library like `qrcode`.  
- **QR Code Scanning**: Browser-based scanning using `html5-qrcode` or similar, feeding scanned data into the backend.  
- **Attendance Recording**: API endpoint to save scan results (event ID, timestamp, user/device).  
- **Theming**: Light/dark mode with `tailwindcss` and `next-themes`.  
- **Database Layer**: Drizzle ORM schemas for `users`, `events`, `attendance`.  
- **API Routes**: Next.js App Router endpoints under `/app/api/activities` and `/app/api/attendance`.  
- **Containerization**: Dockerfile and `docker-compose.yml` for local development.  
- **Error Handling & Validation**: Client-side checks and server-side validation using Zod or custom logic.

---

## 5. Tech Stack & Tools

- **Frontend & Full-Stack Framework**: Next.js (App Router) with React Server Components.  
- **Language**: TypeScript for type safety across the stack.  
- **Styling**: Tailwind CSS + shadcn/ui component library (copied into `/components/ui`).  
- **Theming**: next-themes for light/dark mode support.  
- **Authentication**: Better Auth (client in `lib/auth-client.ts`, server in `app/api/auth/[...all]/route.ts`).  
- **Database**: PostgreSQL, accessed via Drizzle ORM.  
- **Containerization**: Docker & Docker Compose for consistent environments.  
- **Deployment**: Vercel (recommended) with environment variables managed via `.env`.  
- **Utilities**: clsx and tailwind-merge in `lib/utils.ts`.  
- **IDE & Plugins**: VSCode with Windsurf (AI code suggestions) and Cursor (smart completions).

---

## 6. Non-Functional Requirements

- **Performance**: Page loads under 1.5 seconds on a typical 4G connection; QR scanning latency under 300ms.  
- **Security**: All traffic over HTTPS; sessions stored securely with HTTP-only cookies; input sanitization to prevent injection.  
- **Scalability**: Support up to 1,000 active users without degradation; database connection pooling.  
- **Usability**: Responsive design for desktop and mobile; clear error messages; accessible form labels.  
- **Maintainability**: Strict TypeScript rules; Prettier and ESLint for consistent code style; modular folder structure.  
- **Accessibility (A11y)**: WCAG 2.1 AA compliance for core flows; keyboard navigation and screen-reader labels.

---

## 7. Constraints & Assumptions

- Node.js version ≥18.x and Docker installed for local development.  
- PostgreSQL instance available (locally via Docker or hosted provider).  
- Better Auth service credentials and callbacks configured via environment variables.  
- Users have devices with a modern browser and a camera for QR scanning.  
- Vercel or another cloud host supports Next.js App Router deployments.

---

## 8. Known Issues & Potential Pitfalls

- **QR Scanning Reliability**: Different camera resolutions and lighting conditions may affect scan success.  
  *Mitigation:* Use a well-maintained library like `html5-qrcode`, provide on-screen instructions, and fall back to manual code entry.

- **API Rate Limits**: Too many scan submissions in a short timeframe could hit server limits.  
  *Mitigation:* Implement throttling or debouncing on the client, and rate-limit on the server.

- **Database Migrations**: Schema changes for events and attendance must be versioned.  
  *Mitigation:* Use Drizzle’s migration tooling or a migration framework like `dbmate`.

- **Cross-Browser Compatibility**: The camera API is not uniform across browsers.  
  *Mitigation:* Test on Chrome, Firefox, Safari; provide fallback or guidance.

- **Offline Scanning**: Lack of internet connectivity prevents immediate recording.  
  *Mitigation:* Optionally queue scanned codes locally and sync when online.


---

*This PRD serves as the single source of truth for the AI model and future technical documents. It outlines what to build now, what to defer, and all the details needed to move forward without guesswork.*
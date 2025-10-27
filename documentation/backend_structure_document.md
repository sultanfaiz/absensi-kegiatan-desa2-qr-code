# Absensi-Kegiatan-Desa2-QR-Code Backend Structure Document

This document outlines the backend setup for the **Absensi-Kegiatan-Desa2-QR-Code** project. It describes how the system is built, how data is managed, and which services and tools are used to ensure reliability, security, and performance.

## 1. Backend Architecture

- **Next.js App Router**: We use Next.js both for the frontend and backend. Server-Side Rendering (SSR), Static Site Generation (SSG), and built-in API routes live in the same codebase.
- **TypeScript**: Strong typing everywhere helps us catch errors early and makes the code easier to understand and maintain.
- **Design Patterns & Structure**:
  - Layered approach (routing → business logic → data access).
  - Clear folder separation: `/app` for pages and API routes, `/db` for schema & connection, `/lib` for utilities, `/components` for UI pieces.
- **Drizzle ORM**: Provides type-safe database queries and schema definitions for PostgreSQL.
- **Better Auth**: Handles sign-up, sign-in, session management, and token validations out of the box.
- **Docker**: Ensures consistent environments in development, testing, and production.

**Scalability & Performance**:
- API routes are serverless-friendly, so they automatically scale.
- Next.js caching and ISR (Incremental Static Regeneration) reduce load on the database.
- Modular code structure allows independent scaling of features in the future.

## 2. Database Management

- **Type**: Relational (SQL).
- **System**: PostgreSQL.
- **ORM**: Drizzle ORM for schema definitions and queries.

**Data Flow & Practices**:
- Connection pooling is managed by the Drizzle client.
- Environment variables (`.env`) store database URL, credentials, and secrets.
- Migrations and schema changes are tracked in code, reducing manual steps.
- Future plans include regular backups and read-replica configurations for high availability.

## 3. Database Schema

The database currently supports user authentication. Below is a human-readable description, followed by SQL for the existing tables, and an extension for attendance tracking.

### 3.1 Human-Readable Schema

- **users**: Stores user profiles and credentials.
- **accounts**: Links external providers (if any) to our user records.
- **sessions**: Tracks active login sessions and expiration.
- **activities** (future): Defines events or gatherings in the village.
- **attendance** (future): Records which user attended which activity and when.

### 3.2 SQL Schema (PostgreSQL)

```sql
-- 1. Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Accounts table (for third-party auth)
CREATE TABLE accounts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  provider VARCHAR(50) NOT NULL,
  provider_account_id VARCHAR(255) NOT NULL,
  access_token TEXT,
  refresh_token TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Sessions table
CREATE TABLE sessions (
  id SERIAL PRIMARY KEY,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Future tables for QR attendance:

-- 4. Activities table
CREATE TABLE activities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE,
  qr_code TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Attendance table
CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  activity_id INTEGER REFERENCES activities(id) ON DELETE CASCADE,
  checked_in_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 4. API Design and Endpoints

We follow a RESTful approach using Next.js API routes. Key endpoints:

- **Authentication** (`/api/auth/[...all]`)
  - POST `/api/auth/sign-up`
  - POST `/api/auth/sign-in`
  - POST `/api/auth/sign-out`
  - GET `/api/auth/session`

- **Activities**
  - GET `/api/activities` → List all activities
  - GET `/api/activities/:id` → Get details for one activity
  - POST `/api/activities` → Create a new activity (protected)
  - PUT `/api/activities/:id` → Update activity (protected)
  - DELETE `/api/activities/:id` → Remove activity (protected)

- **Attendance**
  - GET `/api/attendance?activityId=` → List attendees for an event
  - POST `/api/attendance` → Record a check-in (requires valid QR)

Each endpoint:
- Validates input.
- Uses Better Auth middleware to protect private routes.
- Calls Drizzle ORM for database operations.
- Returns clear HTTP status codes and JSON payloads.

## 5. Hosting Solutions

- **Primary Host**: Vercel (seamless Next.js integration).
- **Containerization**: Docker/Docker Compose can run the app locally or on any Docker-compatible host.

**Benefits**:
- Vercel autoscaling and global edge network.
- Zero-configuration deployments from Git.
- Docker ensures dev/prod parity and easy migration to other clouds if needed.

## 6. Infrastructure Components

- **Load Balancer**: Handled by Vercel’s edge network.
- **CDN**: Vercel CDN speeds up asset delivery (JS, CSS, images).
- **Caching**: Next.js ISR and browser caching headers.
- **Container Runtime**: Docker images define the runtime environment.
- **Environment Management**: Separate `.env` files for development, staging, and production.

These pieces work together to provide fast responses, high availability, and smooth user experiences worldwide.

## 7. Security Measures

- **Authentication & Authorization**:
  - Better Auth for secure sign-in, token management, and session storage.
  - Protected API routes ensure only logged-in users perform certain actions.
- **Data Encryption**:
  - HTTPS enforced on all endpoints.
  - Database credentials and secrets stored in environment variables, never committed to Git.
- **Input Validation**:
  - Server-side checks on incoming data to prevent SQL injection or invalid records.
- **Future Enhancements**:
  - Role-Based Access Control (RBAC) to restrict features by user roles.
  - Rate limiting on critical endpoints to prevent abuse.

## 8. Monitoring and Maintenance

- **Logging & Metrics**:
  - Vercel provides request logs and error tracking out of the box.
  - Console logs and Drizzle errors surface in real time.
- **Health Checks**:
  - Endpoint pings (e.g., a `/healthz` route) can be used by uptime services.
- **Maintenance Strategies**:
  - Scheduled dependency updates (with automated tests).
  - Periodic database backups and restoration drills.
  - Security audits and vulnerability scans on container images.

## 9. Conclusion and Overall Backend Summary

The Absensi-Kegiatan-Desa2-QR-Code backend is built on familiar, modern technologies that prioritize developer productivity, security, and end-user performance. By leveraging Next.js for both UI and API, PostgreSQL with Drizzle ORM for reliable data storage, and Better Auth for seamless authentication, the system is primed for:

- Quick iteration on QR code attendance features.
- Easy scaling through serverless functions and Docker containers.
- Confident maintenance aided by TypeScript’s type safety and clear project structure.

As development continues, implementing the QR code generation/scanning flows, extending the schema for activities and attendance, and adding more robust monitoring and role-based controls will complete the vision of an efficient, secure village event attendance platform.
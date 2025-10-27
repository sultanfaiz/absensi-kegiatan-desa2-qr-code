# Security Guidelines for `absensi-kegiatan-desa2-qr-code`

This document outlines best practices and concrete recommendations to harden the security posture of the `absensi-kegiatan-desa2-qr-code` application. It follows core security principles—Security by Design, Least Privilege, Defense in Depth—and covers authentication, data protection, API security, infrastructure, dependency management, and QR code-specific concerns.

---

## 1. Authentication & Access Control

### 1.1 Robust Authentication
- Enforce strong password policies: minimum 12 characters, mixed case, digits, symbols.  
- Use Argon2id or bcrypt with unique salts (Better Auth supports this by default).  
- Implement email verification and password-reset flows to prevent unauthorized sign-ups.

### 1.2 Secure Session Management
- Store sessions in HTTP-only, Secure, SameSite=Strict cookies.  
- Rotate session identifiers on privilege elevation and after login.  
- Enforce idle and absolute session timeouts (e.g., idle = 15 min, absolute = 24 h).  
- Provide a server-side logout endpoint that revokes the session in the database.

### 1.3 Role-Based Access Control (RBAC)
- Define roles (e.g., `admin`, `organizer`, `attendee`) in your Drizzle schema.  
- Perform server-side authorization checks on every API route and page that modifies data.  
- Adopt the principle of least privilege—only expose endpoints and UI actions to roles that require them.

### 1.4 Multi-Factor Authentication (MFA)
- Integrate an optional TOTP or SMS-based MFA for users with `admin` or `organizer` roles.  
- Store MFA secrets encrypted at rest (e.g., using AES-256).

---

## 2. Input Handling & Data Protection

### 2.1 Server-Side Input Validation
- Use a validation library (e.g., Zod) on all API routes (`/app/api/**/route.ts`) to enforce types and constraints.  
- Validate file uploads for type, size, and content. Reject unexpected MIME types and prevent path traversal.

### 2.2 Prevent Injection Attacks
- Use Drizzle ORM’s parameterized queries exclusively; never interpolate raw SQL.  
- Sanitize any dynamic values that flow into templates or client-side rendering.  

### 2.3 Output Encoding
- Apply context-aware encoding when injecting user data into HTML (e.g., using React’s default escaping).  
- For any dynamic attributes (URLs, CSS), ensure proper escaping to avoid XSS.

### 2.4 Data Encryption & Privacy
- Enforce TLS 1.2+ for all connections (application, database).  
- Encrypt sensitive environment variables and production secrets with a vault solution (HashiCorp Vault, AWS Secrets Manager).  
- Mask or redact PII (e.g., phone numbers, emails) in logs and error messages.

---

## 3. API & Service Security

### 3.1 Transport Security
- Redirect all HTTP traffic to HTTPS via `next.config.js` or reverse-proxy rules.  
- Enable HSTS with `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.

### 3.2 CORS and CSRF
- Restrict CORS to trusted origins only.  
- Use `next/csrf` or a synchronizer token pattern for state-changing requests (POST, PUT, DELETE).  

### 3.3 Rate Limiting & Throttling
- Implement per-IP and per-account rate limits on authentication endpoints to mitigate brute-force attacks.  
- Consider a generic rate-limiter middleware (e.g., `express-rate-limit`) for API routes.

### 3.4 API Versioning & Minimal Exposure
- Version your API endpoints (e.g., `/api/v1/activities`).  
- Return only necessary fields in JSON responses; avoid exposing internal IDs or secrets.

---

## 4. Web Application Security Hygiene

### 4.1 Security Headers
- `Content-Security-Policy`: restrict scripts, styles, frames to trusted sources.  
- `X-Frame-Options: DENY` or `Content-Security-Policy: frame-ancestors 'none'` to prevent clickjacking.  
- `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer-when-downgrade`.

### 4.2 Secure Cookies
- Set `HttpOnly; Secure; SameSite=Strict` on all session and CSRF cookies.

### 4.3 Client-Side Storage
- Avoid persisting sensitive tokens (JWTs) in `localStorage` or `sessionStorage`. Use secure cookies instead.

---

## 5. Infrastructure & Configuration Management

### 5.1 Secrets Management
- Remove all hardcoded secrets from code and `.env.example`.  
- Leverage a centralized vault for production credentials.  
- Rotate keys and credentials periodically.

### 5.2 Docker Hardening
- Build images with a non-root user.  
- Use minimal base images (e.g., `node:18-alpine`).  
- Scan images regularly for vulnerabilities (e.g., using `docker scan`).

### 5.3 Server & Network Hardening
- Disable unnecessary ports and services.  
- Keep OS, Node.js, Next.js, and dependencies up to date with security patches.

---

## 6. Dependency Management & CI/CD Security

### 6.1 Secure Dependencies
- Maintain lockfiles (`package-lock.json`) and audit dependencies with `npm audit` or SCA tools (Snyk, Dependabot).  
- Remove unused packages to reduce the attack surface.

### 6.2 CI/CD Pipeline Security
- Enforce branch protection and require code review before merges.  
- Run automated tests, linters, and SCA scans on every pull request.  
- Store CI secrets securely (e.g., GitHub Actions secrets) and restrict access.

---

## 7. QR Code Generation & Validation

### 7.1 Secure QR Code Production
- Generate QR codes server-side using a validated library (e.g., `qr-code-styling`).  
- Embed only non-sensitive identifiers (e.g., a signed activity-token) in the QR payload.  

### 7.2 QR Code Scanning & Replay Prevention
- Validate QR payloads against a server-side allow-list and verify signatures (HMAC or public-key).  
- Mark each scan as single-use: record a timestamp and prevent duplicate check-ins.

---

## 8. Monitoring, Logging & Incident Response

- Centralize logs with a structured format; avoid logging PII or secrets.  
- Integrate a monitoring/alerting solution (e.g., Sentry, Datadog) for unexpected errors or suspicious activity.  
- Maintain an incident response plan: define escalation paths, data breach procedures, and post-mortem reviews.

---

**By adhering to these guidelines, the `absensi-kegiatan-desa2-qr-code` application will achieve a robust security posture—protecting user data, ensuring system availability, and safeguarding against common web threats.**
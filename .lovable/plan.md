## Battery Passport Network (BPN) — Frontend MVP Prototype

A demo-ready SaaS prototype: a public landing site inspired by the reference site, plus an authenticated app (dashboard, devices, passports, analytics, reports, profile, settings). Firestore is used only for auth-related CRUD (users + profile); everything else is mock data.

### Stack decisions
- Keep the project's actual stack: **TanStack Router** on Vite + TypeScript (the request says "React Router" but the template uses TanStack Router — switching would break the scaffold). All navigation semantics remain the same.
- Tailwind v4 + shadcn/ui + Lucide + Recharts (already available or added via `bun add`).
- Firebase Web SDK (Firestore only) via `bun add firebase`.
- Password hashing with the browser `SubtleCrypto` API (PBKDF2, per-user salt) — no plaintext stored, no extra deps.

### Environment / secrets
- Create `.env` with the seven `VITE_FIREBASE_*` vars. `VITE_FIREBASE_API_KEY` is a publishable client key, safe in the frontend.
- Append `.env` to `.gitignore`.
- Firebase initialized in `src/lib/firebase.ts` reading from `import.meta.env`; never hardcoded.

### Landing site (public routes)
Match the layout, sections, order, and visual language of the reference site — dark hero-to-light gradient sections, emerald accent, serif italic display headings, mono nav labels. Sections:
1. Sticky top nav (Home / About / Platform / How It Works / Market / Pricing / FAQ / Book a Demo + Login/Get Started).
2. Hero — "Certify Trust. Protect Every Margin." with dashboard-snapshot card visual.
3. Validated ROI stats grid.
4. Core capabilities grid.
5. How It Works timeline.
6. Market / audience section.
7. Pricing tiers.
8. FAQ accordion.
9. Footer.

"Login" and "Get Started" route into the app auth screens.

### Auth (Firestore-only, custom)
- `users` collection: `{ id, companyName, fullName, email, passwordHash, salt, createdAt }`.
- Sign up: unique-email check → PBKDF2 hash → `addDoc`.
- Login: query by email → verify hash → store minimal session (`userId`) in `localStorage`; React context exposes current user.
- Logout clears the session.
- Route guard component redirects unauthenticated app routes to `/login`.

### App shell (authenticated)
Collapsible sidebar (shadcn Sidebar) with: Dashboard, Devices, Battery Passports, Analytics, Reports, Profile, Settings, Logout. Top bar with user menu. Responsive: sidebar collapses to icons on tablet, sheet drawer on mobile.

### Pages
- **Dashboard** — 6 KPI cards (Total Devices, Passports Generated, Avg Grade, High Risk, Compliance, Avg Commercial Life), Recent Devices table, Recent Passports list, Quick Stats.
- **Devices** — table with actions (View / Generate Passport / Delete with confirm dialog), Add Device dialog form. All in-memory state via a `MockDataContext`.
- **Battery Passports** — list + detail page per device: Passport ID, device, grade badge (BPN-A…BPN-X), commercial life, authenticity, risk, compliance, generated date, AI Summary block.
- **Analytics** — Recharts: Grade Distribution (bar), Commercial Life (bar), Risk Distribution (pie), Devices Processed (line).
- **Reports** — table with Download → generates a mock Battery Passport PDF client-side via `jspdf` + `jspdf-autotable`.
- **Profile** — view/edit companyName, fullName, email (persisted to Firestore user doc).
- **Settings** — Profile settings link, Change Password (re-hashes and updates Firestore), theme placeholder (light/dark toggle wired to `.dark` class), notifications toggle (UI only).

### Mock data
`src/lib/mock-data.ts` generates ~20 devices and ~20 passports with realistic brand/model/health/cycle-count values. Grades computed from health % using the BPN taxonomy (A ≥95, B 85–94, C 70–84, D 55–69, E 40–54, X <40 or flagged). Deterministic seed so refresh keeps the same set. Devices added at runtime append to the in-memory list.

### Reusable UI
- `KpiCard`, `GradeBadge`, `RiskBadge`, `ComplianceBadge`, `PageHeader`, `EmptyState`, `LoadingSkeleton`, `ConfirmDialog`.
- Sonner toasts for success/error, confirm dialog before deletion, skeletons on initial loads, error boundary already present at root.

### Folder structure
```text
src/
  lib/            firebase.ts, auth.ts, hash.ts, mock-data.ts, pdf.ts, utils.ts
  types/          index.ts (User, Device, Passport, Grade, Risk, Compliance)
  context/        auth-context.tsx, mock-data-context.tsx
  components/
    ui/           (shadcn)
    app/          AppSidebar, AppShell, KpiCard, GradeBadge, etc.
    landing/      Nav, Hero, Stats, Capabilities, HowItWorks, Market, Pricing, FAQ, Footer
  routes/
    __root.tsx
    index.tsx                    landing
    login.tsx  signup.tsx
    _app.tsx                     auth-guarded layout w/ sidebar
    _app.dashboard.tsx
    _app.devices.tsx
    _app.devices.$id.tsx
    _app.passports.tsx
    _app.passports.$id.tsx
    _app.analytics.tsx
    _app.reports.tsx
    _app.profile.tsx
    _app.settings.tsx
```

### Explicitly NOT built
Firebase Auth/Storage/Functions/Analytics, admin panel, roles/teams, real AI, IoT, QR verify, payments, audit logs, backend workflows — per constraints.

### Deliverable
A polished, fully responsive, client-demo-ready prototype with working custom auth against Firestore and rich mock data driving the rest of the product surface.

## Customer Portal Portfolio

This portfolio showcases a full-stack customer portal split into a Vue 3 frontend and a NestJS backend. It focuses on real-world flows such as authentication, booking management, invoicing, and administrative controls—perfect for demonstrating end-to-end product engineering capabilities.

### High-Level Features

1. **Authentication & User Management**
   - Email/password registration, login, logout
   - JWT refresh/access tokens, secure cookie storage
   - Password reset via email OTP or signed link
   - Role-aware UI states for `customer` vs `admin`

2. **Customer Dashboard**
   - Account overview cards
   - Quick actions (manage profile, bookings, invoices)
   - Notification/announcement feed with badge counts

3. **Profile Management**
   - Personal info + multi-address management
   - Avatar upload with image optimization
   - Change password with strength meter

4. **Booking / Order Management**
   - Paginated listing with search + filters
   - Detail view, status timeline, cancellation flow
   - Server-driven sorting, optimistic UI updates

5. **Invoices & Payments**
   - Invoice list/detail, PDF export
   - Paid/unpaid badges and history
   - Optional integration with Stripe test mode

6. **Promo Code Application**
   - Reusable discount component
   - Backend validation, error messaging, recalculated totals

7. **Notification Center**
   - Read/unread state
   - Optional Server-Sent Events channel
   - Pinia store for real-time badge counts

8. **Admin Panel**
   - User search/filter
   - Role toggling and soft delete/deactivation
   - Audit log table

### Tech Stack

| Layer    | Stack                                              |
|----------|----------------------------------------------------|
| Frontend | Vue 3, Vite, TypeScript, Pinia, Vue Router, Axios, Tailwind |
| Backend  | NestJS, Prisma, PostgreSQL, JWT, Nodemailer, Stripe SDK |
| Testing  | Vitest + Vue Test Utils (frontend), Jest + Supertest (backend) |
| Tooling  | Turbo Repo (optional), ESLint, Prettier, Husky     |

### Repo Layout

```
customer-portal/
├── frontend/     # Vue 3 SPA
├── backend/      # NestJS API
└── README.md
```

Continue by following the setup guides inside each subdirectory.


# Ahinsha Construction Billing Management

Next.js + TypeScript + Tailwind CSS v3 + Lucide Icons admin panel.

## Included
- Protected admin area with client-side auth guard
- Login with demo credentials
- Forgot password → OTP API route
- OTP displayed on the forgot-password screen for development
- OTP verification + reset password flow
- Dashboard with contract / received / spent / available balance
- Construction sites
- Daily expenses
- Client payments
- Clients
- Responsive sidebar/admin UI
- Mock data ready to replace with a real database/API

## Demo login
Email: `adityaj698@gmail.com`
Password: `Aditya@123`

## Run
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production notes
The current auth/data layer is intentionally demo-ready. For production:
1. Add PostgreSQL/MySQL + Prisma or your preferred ORM.
2. Store password hashes, sessions/JWTs and OTPs server-side.
3. Replace the demo OTP response with an email/SMS provider.
4. Add role-based permissions.
5. Persist sites, expenses and payments through API/database.
6. Add audit logs and receipt/invoice PDF generation.

# CorePOS Web Admin Panel

Browser-based admin dashboard for the CorePOS modular POS system.

## Tech Stack

- React 18 + TypeScript + Vite
- TailwindCSS + shadcn/ui
- React Router
- TanStack Query (React Query)
- Recharts
- React Hook Form + Zod

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Demo Accounts

| Username    | Role           | Password      |
|-------------|----------------|---------------|
| admin       | Super Admin    | password123   |
| manager     | Branch Manager | password123   |
| accountant  | Accountant     | password123   |
| cashier     | Cashier        | password123   |

## Project Structure

```
src/
├── components/     # UI components (layout, shared, shadcn/ui)
├── context/        # Auth context & RBAC
├── hooks/          # Data-fetching hooks (useBranches, useEmployees, etc.)
├── mock/           # Mock data (swap for real API later)
├── pages/          # Route pages
├── lib/            # Utils & API client
└── types/          # TypeScript interfaces
```

## Connecting a Real Backend

1. Set `VITE_API_URL` in `.env` to your API base URL
2. Replace mock implementations in `src/hooks/` with real `apiClient` calls
3. Update `AuthContext` login to call your auth endpoint

## Build

```bash
npm run build
npm run preview
```
# My-Shop
# My-Shop POS Web App

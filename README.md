# Tiffin Management Web App

Production-ready, mobile-first tiffin tracking app with:

- React + Vite + Tailwind frontend
- Node.js + Express backend
- MongoDB + Mongoose data layer
- JWT auth with Admin/Customer roles

## 1) Backend setup

```bash
cd backend
npm install
copy .env.example .env
```

Update `.env`:

- `MONGO_URI` (your MongoDB connection string)
- `JWT_SECRET` (secure random secret)
- `PORT` (optional, default `5000`)

Run backend:

```bash
npm run dev
```

## 2) Frontend setup

```bash
cd frontend
npm install
copy .env.example .env
```

Run frontend:

```bash
npm run dev
```

## 3) API overview

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Customers (admin only)
- `GET /api/customers`
- `POST /api/customers`
- `PUT /api/customers/:id`
- `DELETE /api/customers/:id`

### Meals
- `POST /api/meals/mark` (admin only)
- `GET /api/meals/:customerId`
- `GET /api/meals/summary/:customerId?month=YYYY-MM`

## 4) Seed an admin user quickly

Use register endpoint once with `role: "admin"`:

```json
{
  "name": "Admin",
  "phone": "9999999999",
  "password": "admin123",
  "role": "admin"
}
```

Then login from UI and start adding customers.

## 5) Bonus implemented

- Monthly meal totals
- Clean SaaS-style responsive UI
- Reusable components (`CustomerCard`, `MealToggle`, `SummaryCard`, `Navbar`)

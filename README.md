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

## 6) Deploy on Render (Backend) + Vercel (Frontend)

### A) Deploy backend on Render

This repo includes `render.yaml` for quick setup.

1. Push project to GitHub.
2. In Render, click **New +** -> **Blueprint**.
3. Connect your GitHub repo and deploy.
4. Set required env vars in Render service:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CORS_ORIGIN` (set this to your Vercel frontend URL, e.g. `https://your-app.vercel.app`)

After deploy, copy backend URL, for example:
`https://tiffin-management-api.onrender.com`

### B) Deploy frontend on Vercel

1. In Vercel, click **Add New Project** and import same GitHub repo.
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add environment variable:
   - `VITE_API_URL` = your Render backend URL
4. Deploy.

`frontend/vercel.json` is added for SPA rewrite support.

### C) Final production wiring

After Vercel gives you domain:

1. Copy Vercel URL (example `https://your-app.vercel.app`)
2. Update Render `CORS_ORIGIN` with this URL.
3. Redeploy Render service.
4. Test login and all APIs from deployed frontend.

## 7) Production checklist

- Use a strong `JWT_SECRET`
- Use MongoDB Atlas in production
- Do not commit `.env`
- Keep `CORS_ORIGIN` restricted to your frontend domain

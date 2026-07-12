# 🛒 Price Tracker

A full-stack price tracking application built with **Next.js**, **Prisma**, and **Supabase PostgreSQL** that allows users to track products from supported e-commerce websites. The application periodically checks product prices using scheduled cron jobs, stores price history, and automatically sends email notifications whenever a product's price drops.

---

## ✨ Features

- 🔐 User authentication
- ➕ Add products to track using a product URL
- 🤖 Automatic product scraping
- 💰 Real-time price tracking
- 📈 Price history storage
- 📧 Email notifications on price drops
- ⏰ Automated price checks using Vercel Cron Jobs
- 🛡️ Protected cron endpoint using a secret token
- 💾 Persistent PostgreSQL database with Prisma ORM

---

## 🛠️ Tech Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

### Backend

- Next.js Route Handlers
- Prisma ORM
- Supabase PostgreSQL

### Authentication

- NextAuth.js

### Scraping

- Firecrawl

### Notifications

- Nodemailer

### Deployment

- Vercel

---

## 🚀 How It Works

1. User signs in.
2. User submits a product URL.
3. Product information is scraped and stored.
4. Vercel Cron Jobs periodically scrape the latest price.
5. If the price changes:
   - A new price history record is created.
   - The product is updated.
6. If the price drops:
   - An email notification is sent to the user.

---

## 📂 Project Structure

```text
app/
 ├── api/
 │    ├── auth/
 │    ├── cron/
 │    └── products/

lib/
 ├── prisma.ts
 ├── firecrawl.ts
 └── sendEmail.ts

prisma/
 └── schema.prisma
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=

NEXTAUTH_SECRET=
NEXTAUTH_URL=

EMAIL_USER=
EMAIL_PASS=

CRON_SECRET=

FIRECRAWL_API_KEY=
```

---

## ⏰ Cron Job

Example `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron",
      "schedule": "0 * * * *"
    }
  ]
}
```

---

## 📧 Email Notifications

When a product's price decreases, the application automatically sends an email containing:

- Product name
- Previous price
- Current price
- Product URL

---

## ▶️ Running Locally

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

---

## 📌 Future Improvements

- SMS notifications
- Support for more e-commerce websites
- Price analytics dashboard
- Wishlist management
- Browser extension

---

## 📄 License

MIT License

---

## 👨‍💻 Author

**Amar Badiger**

# Bechedaw.com: Community Buy & Sell Marketplace

Bechedaw is a full-stack marketplace for pre-owned goods in Bangladesh. This repository is the website (Next.js). The API is in a separate repository.

## Purpose

Buying used things in social media groups is risky: nobody checks the sellers, searching is hard, and payments are not safe. Bechedaw solves this with sellers and listings that an admin has approved, real search and filters, online payment, and reviews from real buyers.

## Links

- **Live site:** https://bechedaw-red.vercel.app
- **Live API:** https://bechedaw-server-one.vercel.app
- **Server repository:** https://github.com/Irtisam99/BecheDaw-Server

## Test logins

| Role   | Email           | Password           |
| ------ | --------------- | ------------------ |
| Admin  | ADD_ADMIN_EMAIL | ADD_ADMIN_PASSWORD |
| Seller | ADD_SELLER_EMAIL | ADD_SELLER_PASSWORD |
| Buyer  | ADD_BUYER_EMAIL | ADD_BUYER_PASSWORD |

The payment page is the SSLCommerz sandbox, so no real money is used. Test card: `4111 1111 1111 1111`, any future date, CVV `111`, OTP `111111`.

## Key features

**For everyone**
- Browse listings with search, filters (category, price, condition, location), sorting and pages, all done by the database
- Bechedaw Assistant: an AI chat (Google Gemini) that recommends only items that are really for sale, in English and Bangla
- Day and night mode, and a layout for phone, tablet and desktop

**Buyers**
- Pay online with SSLCommerz
- Follow orders, mark them as delivered, ask for a refund, and download a receipt
- Review delivered orders, save items to a wishlist, and apply to become a seller

**Sellers**
- Open a shop after an admin approves the application
- Create, edit and delete listings with up to 5 photos
- Ship orders, and see sales, income and charts
- Buy from other sellers with the same account

**Admins**
- See revenue, monthly trends, best sellers and popular categories
- Approve or reject sellers and listings, and feature listings on the homepage
- Manage users, categories, orders, refunds, transactions and reviews

**Security**
- Login with email or Google (BetterAuth), and JWT checks on every private API route
- Every role can open only its own dashboard
- The price always comes from the database, and each payment is checked with SSLCommerz on the server

## Technology

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Motion, BetterAuth, MongoDB, Google Gemini

## npm packages

| Package | What it does here |
| --- | --- |
| `next`, `react`, `react-dom` | The website |
| `better-auth`, `@better-auth/mongo-adapter`, `mongodb` | Accounts, login and JWT, saved in MongoDB |
| `@google/genai` | The AI assistant |
| `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn` | Buttons, dialogs, menus and other components |
| `tailwindcss`, `tw-animate-css` | Styles |
| `motion` | Animations |
| `embla-carousel-react` | Sliders |
| `recharts` | Charts |
| `lucide-react`, `react-icons` | Icons |
| `next-themes` | Day and night mode |
| `sonner` | Toast messages |

## Run it on your computer

You need Node.js 24, and the [server](https://github.com/Irtisam99/BecheDaw-Server) must be running.

1. Install the packages: `npm install`
2. Make a `.env` file in this folder:

   | Name | What it is |
   | --- | --- |
   | `NEXT_PUBLIC_API_URL` | Address of the server, like `http://localhost:8000` |
   | `BETTER_AUTH_URL` | Address of this website, like `http://localhost:3000` |
   | `BETTER_AUTH_SECRET` | A long random text |
   | `MONGODB_URI` | Connection string of MongoDB Atlas |
   | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | For login with Google |
   | `IMAGE_BB_KEY` | For photo uploads (imgbb) |
   | `GEMINI_API_KEY` | For the AI assistant |
   | `ADMIN_EMAIL` | Only for `npm run make-admin` |
   | `GEMINI_MODEL` | Optional: another Gemini model |
   | `CHATBOT_REQUIRE_AUTH` | Optional: `false` lets visitors chat without a login |

3. Start the website: `npm run dev`, and open http://localhost:3000

**Make the first admin:** register an account, write its email in `ADMIN_EMAIL`, and run `npm run make-admin`.

## Folders

```
src/
  app/          pages, and the routes for login, photo upload and the AI chat
  components/   parts of the pages, in one folder for each topic
  hooks/        shared React logic, like loading data
  lib/          helpers, types, login settings and the AI code
scripts/        the script that makes the first admin
```

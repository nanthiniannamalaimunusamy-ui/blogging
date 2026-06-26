<<<<<<< HEAD
# AI-Powered Blogging Platform

A full-stack MERN blogging platform with JWT authentication, role-based access, AI content tools, Cloudinary uploads, Stripe subscriptions, Socket.IO notifications, and a React + Vite + Tailwind frontend.

## Tech Stack

- MongoDB Atlas
- Express.js
- React.js with Vite
- Node.js
- Tailwind CSS
- JWT Authentication
- Redux Toolkit
- React Router
- OpenAI API
- Cloudinary
- Socket.IO
- Stripe
- Nodemailer

## Features

- Register, login, logout, forgot password, reset password
- User roles: admin, author, reader
- Profile management
- Markdown editor with live preview
- Blog CRUD with categories, tags, search, filters, likes, comments, bookmarks, and follows
- AI blog suggestions and SEO metadata generation
- Notifications and realtime updates
- Analytics dashboard
- Premium subscription flow with Stripe
- Admin dashboard
- Responsive UI and dark mode

## Setup

1. Copy `.env.example` to `.env` and fill in the values.
2. Install root dependencies:
   ```bash
   npm install
   ```
3. Install client dependencies:
   ```bash
   cd client
   npm install
   cd ..
   ```
4. Start development:
   ```bash
   npm run dev
   ```

## Environment Variables

Backend variables live in the root `.env` file. The client uses `client/.env` with `VITE_API_URL=http://localhost:5000`.

## Notes

- MongoDB Atlas is used for persistence.
- Cloudinary handles image uploads.
- Stripe webhooks update subscription state.
- Socket.IO delivers notifications in realtime.
=======
# blogging
>>>>>>> 523be2abbaf85565fcc46d7fcf40b7e73ea2e9de

# Smart Bookmarks

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Auth_&_DB-3ECF8E?style=flat-square&logo=supabase)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-Styling-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)

A minimalist, real-time bookmark manager built with **Next.js App Router** and **Supabase**. Designed with a focus on clean UI ("Apple-style" aesthetics), security, and instant state synchronization.

**[🚀 Live Demo](https://your-vercel-url.vercel.app)**

---

## ✨ Features

- **🔐 Google Authentication:** Secure, passwordless login via OAuth 2.0.
- **⚡ Real-time Sync:** Bookmarks appear instantly across tabs and devices without refreshing (powered by Supabase Realtime).
- **🛡️ Row Level Security (RLS):** Data is strictly isolated; users can only view and manage their own bookmarks.
- **🎨 Minimalist UI:** A clean, distraction-free interface with glassmorphism effects and responsive interactions.
- **⚡ Server Actions:** mutation logic handled entirely on the server for speed and security.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Backend:** Supabase (PostgreSQL, Auth, Realtime)
- **Styling:** Tailwind CSS
- **Language:** TypeScript

---

## 🧠 Challenges & Solutions

*This section documents the technical hurdles faced during development, as per assignment requirements.*

### 1. Type Safety in Server Actions
**Problem:** When invoking the `signOut` server action directly from a form's `action` prop, TypeScript raised a type mismatch error. The form expected a function returning `void`, but the async action implicitly returned a promise resolving to an object.
**Solution:** I wrapped the server action in an inline async function block within the JSX and explicitly used the `'use server'` directive. This satisfied the type checker while maintaining the server-side execution context.

### 2. Persisting Auth State in App Router
**Problem:** Next.js App Router aggressively caches pages. Without proper middleware, the client-side session would often desync from the server-side cookies, leading to protected routes being accessible or users being logged out prematurely.
**Solution:** I implemented a robust `middleware.ts` that refreshes the Supabase session on every request. I also utilized separate Supabase clients (`createServerClient` for server components/actions and `createBrowserClient` for client hooks) to handle cookie storage correctly across environments.

### 3. Real-time Updates with Security
**Problem:** I needed to ensure that the real-time subscription (`postgres_changes`) respected the Row Level Security (RLS) policies, so User A wouldn't receive events for User B's bookmarks.
**Solution:** I verified that Supabase's Realtime engine respects RLS. By subscribing to the `bookmarks` channel on the `public` schema with the user authenticated, the WebSocket connection automatically filters events based on the `auth.uid()`, ensuring complete data privacy.

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/smart-bookmark-app.git](https://github.com/your-username/smart-bookmark-app.git)
cd smart-bookmark-app
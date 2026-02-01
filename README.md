# 🚀 Next.js HeroUI Project

A modern web application built using **Next.js (App Router)**, **React**, **HeroUI**, **Tailwind CSS**, and **Framer Motion**.

This README will guide you through:
- Installing Next.js
- Setting up the project
- Fixing common errors
- Running and building the app

---

## 📌 Tech Stack

- Next.js 14+ (App Router)
- React 18
- HeroUI
- Tailwind CSS
- Framer Motion
- Yarn

---

## 📁 Project Structure

project-root/
├── src/
│ ├── app/
│ │ ├── layout.js
│ │ ├── page.js
│ │ └── globals.css
│ │
│ └── components/
│ └── (all the jsx)
│
├── public/
├── package.json
├── yarn.lock
└── README.md

---

## ⚙️ System Requirements

Make sure you have:

- Node.js 18+
- Yarn

Check versions:

node -v
yarn -v


---

## 🚀 Create New Next.js Project

npx create-next-app iic-cu
cd iic-cu

I used 
yarn create next-app iic-cu

then Recommended Selection:
TypeScript? → No
ESLint? → Yes
Tailwind? → Yes
src directory? → Yes
App Router? → Yes
Import alias? → No


---

## ▶️ Run Development Server

yarn dev

## Server path
http://localhost:3000/


---

## 📦 Install Required Libraries

## 🧩 HeroUI Setup

HeroUI components require client-side rendering.

Always add at the top of UI components:

```js
"use client"

🎨 Styling
Global CSS
src/app/globals.css

Local CSS (Component)
Navbar.module.css
Routing (App Router)

Create pages using folders:

src/app/about/page.js   →  /about
src/app/blog/page.js    →  /blog


Example:

export default function About() {
  return <h1>About Page</h1>;
}

🔗 API Routes
src/app/api/users/route.js

export async function GET() {
  return Response.json({ users: [] });
}


Visit:

http://localhost:3000/api/users

🏗 Build for Production
yarn build
yarn start

🧪 Common Errors & Fixes
❌ Module not found
yarn install

❌ framer-motion missing
yarn add framer-motion

❌ HeroUI error
yarn add @heroui/react

❌ Clear cache
rm -rf node_modules yarn.lock
yarn install


(Windows)

rmdir /s /q node_modules
del yarn.lock
yarn install

📌 Best Practices

Keep components in src/components

Use App Router (src/app)

Use "use client" for UI components

Use Tailwind for styling

Use API routes for backend

###ShadcnUI

### GSAp
yarn add gsap


🌍 Deployment

Build the app:

yarn build


Deploy on:

Vercel

Netlify

AWS

DigitalOcean

📄 License

Open-source. Free to use and modify.

❤️ Author

Built with ❤️ using Next.js & React

## Nejarul Islam
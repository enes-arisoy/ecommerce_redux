# 🛍️ E-Commerce Redux

A modern shoe & fashion store built with **React**, **Redux Toolkit**, and **Tailwind CSS**. Browse products, manage your cart, and sign in — all with a clean, responsive UI.

## ✨ Features

- 🔐 **Authentication** — Sign up, sign in, and protected routes with `localStorage` persistence
- 🛒 **Shopping cart** — Add items, update quantities, remove products, and see live totals
- 👟 **Product catalog** — Filter by category (Shoes, Hoodies, Dresses, and more)
- 🔍 **Product details** — View sizes, colors, and full product info
- 🎠 **Hero slider** — Auto-rotating banner on the home page
- 📱 **Responsive layout** — Navbar, footer, and mobile-friendly design
- 🎨 **Tailwind CSS v4** — Utility-first styling with smooth hover transitions

## 🧰 Tech Stack

| Category | Tools |
| --- | --- |
| ⚛️ Frontend | React 19, React Router v7 |
| 🗂️ State | Redux Toolkit, React-Redux |
| 🎨 Styling | Tailwind CSS v4 |
| ⚡ Build | Vite 8 |
| 🎯 Icons | React Icons |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/enes-arisoy/ecommerce_redux.git

# Enter the project folder
cd ecommerce_redux

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Scripts

```bash
npm run build    # 📦 Production build
npm run preview  # 👀 Preview production build
npm run lint     # 🔎 Run ESLint
```

## 📁 Project Structure

```
src/
├── app/
│   └── store.js              # Redux store configuration
├── components/
│   ├── card/                 # Product card
│   ├── carddetail/           # Product detail page
│   ├── cart/                 # Shopping cart
│   ├── filteredproducts/     # Category product list
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── navbar/               # Navigation bar
│   ├── slider/               # Home page slider
│   └── protectedRoute/       # Auth guard
├── features/slices/
│   ├── authSlice.jsx         # Auth state
│   ├── cartSlice.jsx         # Cart state
│   ├── productSlice.jsx      # Product state
│   └── sliderSlice.jsx       # Slider state
└── data/
    └── dummydata.jsx         # Sample products & slider data
```

## 🗺️ Routes

| Route | Description |
| --- | --- |
| `/login` | 🔑 Sign in |
| `/register` | 📝 Create account |
| `/` | 🏠 Home (slider + categories) |
| `/filteredproducts/:type` | 👕 Filtered product list |
| `/carddetail/:type/:id` | 📋 Product detail |
| `/cart` | 🛒 Shopping cart |

## 🔒 Authentication Flow

1. Register a new account on `/register`
2. Sign in on `/login`
3. Protected routes redirect unauthenticated users to login
4. Session persists via `localStorage`

## 👤 Author

- GitHub: [@enes-arisoy](https://github.com/enes-arisoy)

## 📄 License

This project is open source and available for learning purposes.

![]()
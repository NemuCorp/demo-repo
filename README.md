# DemoRepo

A full-stack e-commerce web application built with React, TypeScript, Go, and PostgreSQL. Browse products, manage a shopping cart, and handle user authentication — all in one clean monorepo, wrapped in a polished **'Claude Sunset' glassmorphism UI** (frosted-glass navbar and cards, luminous coral→tangerine→rose gradients over a violet-tinted backdrop, refined Manrope typography, and a full light/dark toggle).

---

## Screenshots

Every page below is rendered in the **'Claude Sunset'** design language: translucent frosted-glass surfaces (`backdrop-filter` blur with a 1px glass border), a layered radial-gradient background that glows violet near the top-left, coral near the top-right, and rose at the bottom, accent-gradient primary buttons, gradient-sheen price/stat values, and a sticky glass navbar with a light/dark theme toggle.

### Home Page — Product Catalog

![Home Page](screenshots/home.png)

Browse all available products in a responsive grid layout. Each product card shows the name, price, stock status, and an image placeholder. The hero banner uses the coral-to-tangerine luminous gradient with blurred radial highlights.

### Products

![Products](screenshots/products.png)

The full product catalog rendered in a responsive grid of frosted-glass cards. Each card links to the product's detail page and offers a gradient one-tap *Add to Cart*.

### Product Detail Page

![Product Detail](screenshots/product-detail.png)

View detailed information about a product, including its description, price, stock availability, and an image, on a glass panel with gradient-sheen pricing. Authenticated users can add items to their cart directly from this page.

### Shopping Cart

![Cart](screenshots/cart.png)

Review and manage items in your cart on translucent glass rows. Update quantities or remove items (with a gradient-sheen total) before proceeding to checkout.

### Login & Register

| Login | Register |
|-------|----------|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

Secure authentication with hashed passwords and session tokens, presented on centered frosted-glass form cards. Users can register a new account or log in with existing credentials — in the light or dark theme.

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

Administrators manage products and monitor store-wide analytics from a dedicated glass admin panel with hover-glow stat cards, a translucent analytics grid, and color-coded event badges (violet logins, tangerine registrations, success/danger cart actions).

### Admin Product Management

![Admin Product Management](screenshots/admin-products.png)

Create, edit, and delete product listings from the admin panel atop a glass management form and a translucent product table.

## Features

### For Customers
- **Glassmorphism UI ('Claude Sunset')** — Frosted-glass navbar and cards, luminous coral-to-violet gradients, refined Manrope typography, and a light/dark theme toggle that persists across sessions.
- **Product Catalog** — Browse all available products with name, price, stock, and images.
- **Product Details** — View in-depth product information, including descriptions and stock levels.
- **Shopping Cart** — Add, update, and remove items from a persistent cart tied to your account.
- **User Authentication** — Register an account, log in, and log out securely with bcrypt-hashed passwords.
- **Multiple Sessions** — Stay logged in across multiple devices with session token support.

### For Administrators
- **Admin Dashboard** — Protected admin area for managing store content.
- **Product Management** — Create new products, edit existing ones, and remove discontinued items.
- **Analytics & Tracking** — Automatic event tracking (page views, product views, cart actions, registrations) with an admin dashboard.
- **Admin Subdomain Routing** — Serve the admin interface on an `admin.*` subdomain (e.g., `admin.localhost:3000`) with automatic redirect logic in `utils/host.ts`.

### Use Cases
- **Small to medium online stores** — Launch a product catalog with shopping cart functionality quickly.
- **Learning full-stack development** — Study a real-world monorepo combining React, Go, and PostgreSQL.
- **Bootstrapping an e-commerce MVP** — Use the project as a starting point for a custom online shop.
- **Testing frontend/backend integration** — Explore how a React SPA communicates with a Go REST API.

## Tech Stack

| Layer    | Technology                           |
|----------|--------------------------------------|
| Frontend | React 18, TypeScript, React Router 7 |
| Backend  | Go 1.25, Gin web framework           |
| Database | PostgreSQL, raw SQL (no ORM)         |
| Auth     | bcrypt password hashing, session tokens |
| Logging  | Go standard log package                  |

## Project Structure

```
demo-repo/
├── client/                 # React + TypeScript frontend
│   ├── public/             # Static assets
│   └── src/
│       ├── components/     # Reusable UI components (Navbar, Layout, ProtectedRoute, AdminRoute)
│       ├── contexts/       # React contexts (AuthContext)
│       ├── pages/          # Page components (Home, Products, ProductDetail, Cart, Login, Register)
│       │   └── admin/      # Admin pages (Dashboard, AdminStats, ProductManagement)
│       ├── services/       # API client, data-fetching logic, and analytics tracking
│       ├── utils/          # Subdomain routing utilities (host)
│       ├── types/          # TypeScript type definitions
│       ├── App.tsx         # Root component with routes
│       └── index.tsx       # Entry point
├── server/                 # Go + Gin backend
│   ├── db/                 # Database access, prepared statements, migrations (auth, cart, product, tracking)
│   │   ├── db.go, auth.go, cart.go, product.go, tracking.go
│   │   ├── benchmark_test.go
│   │   └── migrations/
│   ├── handler/            # HTTP handlers (auth, cart, product, tracking)
│   │   ├── auth.go, cart.go, product.go, tracking.go
│   │   ├── handler_test.go
│   │   ├── middleware.go
│   │   └── helpers.go
│   ├── logger/             # Logger setup (standard log package)
│   ├── myerrors/           # Sentinel error types
│   ├── main.go             # Server entry point and route configuration
│   └── cmd.go              # CLI commands (migrate, clean, import, export)
└── screenshots/            # Application screenshots
```

## Setup & Running

### Quick Start with Docker Compose

The fastest way to run the entire stack is with a single command:

```bash
git clone https://github.com/NemuCorp/demo-repo.git
cd demo-repo
docker compose up
```

This builds and starts all three services (PostgreSQL, Go backend, React frontend). Once running:

- Frontend: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:8080](http://localhost:8080)

Database migrations run automatically on startup. To stop: `docker compose down`.

### Manual Setup

#### Prerequisites

- **Go 1.25+** — [Download](https://go.dev/dl/)
- **Node.js 18+** and **npm** — [Download](https://nodejs.org/)
- **PostgreSQL** — Running instance (local or remote)

### 1. Clone the repository

```bash
git clone https://github.com/NemuCorp/demo-repo.git
cd demo-repo
```

### 2. Set up the database

Make sure PostgreSQL is running, then set the connection string:

```bash
export DATABASE_URL="postgres://postgres:postgres@localhost:5432/demorepo?sslmode=disable"
```

Run database migrations (from the `server/` directory):

```bash
cd server
go run . up
```

> **Available CLI commands:** `up` (run migrations), `down` (rollback), `clean` (drop all tables), `import`, `export`

### 3. Start the backend server

Optionally set admin credentials before starting the server. If both `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set, an admin account will be seeded automatically:

```bash
export ADMIN_EMAIL="admin@example.com"
export ADMIN_PASSWORD="change-me-in-production"
cd server
go run .
```

The API server starts on `http://localhost:8080`.

### 4. Start the frontend client

In a separate terminal:

```bash
cd client
npm install
npm start
```

The React dev server starts on `http://localhost:3000` and proxies API requests to the Go backend.

### Environment Variables

| Variable               | Default                                       | Description                                      |
|------------------------|-----------------------------------------------|--------------------------------------------------|
| `DATABASE_URL`         | (see above)                                   | PostgreSQL connection string                     |
| `PORT`                 | `8080`                                        | Backend server port                              |
| `ADMIN_EMAIL`          | (none)                                        | Email for the seeded admin account               |
| `ADMIN_PASSWORD`       | (none)                                        | Password for the seeded admin account            |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000,http://admin.localhost:3000` | Comma-separated list of allowed CORS origins     |
| `REACT_APP_API_URL`   | `/api`                                        | Backend API base URL (used by the React SPA)     |
| `REACT_APP_FORCE_ADMIN_VIEW` | (none)                                | If set to `true`, forces admin view regardless of hostname |
| `REACT_APP_ADMIN_URL` | (derived from hostname)                       | Explicit admin site URL (overrides hostname logic) |
| `REACT_APP_TRACKING_ENABLED` | `true`                               | Set to `false` to disable client-side analytics tracking |

## API Endpoints

### Authentication
| Method | Path             | Auth     | Description        |
|--------|------------------|----------|--------------------|
| POST   | `/api/auth/register` | No   | Create a new account |
| POST   | `/api/auth/login`    | No   | Log in, get session   |
| POST   | `/api/auth/logout`   | Yes  | End current session   |
| GET    | `/api/auth/me`       | Yes  | Get current user      |

### Products
| Method | Path              | Auth | Admin | Description            |
|--------|-------------------|------|-------|------------------------|
| GET    | `/api/products`   | No   | No    | List all products      |
| GET    | `/api/products/:id` | No | No    | Get product by ID      |
| POST   | `/api/products`   | Yes  | Yes   | Create a new product   |
| PUT    | `/api/products/:id` | Yes | Yes   | Update a product       |
| DELETE | `/api/products/:id` | Yes | Yes   | Delete a product       |

### Cart
| Method | Path                    | Auth | Description              |
|--------|-------------------------|------|--------------------------|
| GET    | `/api/cart`             | Yes  | View current user's cart |
| POST   | `/api/cart`             | Yes  | Add item to cart         |
| PUT    | `/api/cart/:productId`  | Yes  | Update item quantity     |
| DELETE | `/api/cart/:productId`  | Yes  | Remove item from cart    |

### Tracking
| Method | Path            | Auth | Description           |
|--------|-----------------|------|-----------------------|
| POST   | `/api/track`    | No*  | Record an analytics event |

*Note: Authentication is optional; if provided via Bearer token, the event is attributed to the user.

### Admin
| Method | Path              | Auth | Admin | Description                |
|--------|-------------------|------|-------|----------------------------|
| GET    | `/api/admin/stats` | Yes  | Yes   | Get admin dashboard metrics |

## Available Scripts

### Client (`client/`)

| Command | Description |
|---------|-------------|
| `npm start` | Start the React development server |
| `npm run build` | Create an optimized production build |
| `npm test` | Run the test suite |

### Server (`server/`)

| Command | Description |
|---------|-------------|
| `go run .` | Start the API server |
| `go run . up` | Run database migrations |
| `go run . down` | Rollback the last migration |
| `go run . clean` | Drop all database tables |
| `go run . import` | Import data from a file (stub) |
| `go run . export` | Export data to a file (stub) |
| `go test ./...` | Run all Go tests |

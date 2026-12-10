# نصاية | Nassayeh Delivery (TalabGo) — Full-Stack Web Application

An Alexandria-focused online food, grocery, and daily essentials delivery platform built for **Web Programming — Phase 2** (Faculty of Computers and Data Science, Alexandria University).

Visitors can browse restaurants and stores, filter by category or search query, inspect full store details and menus, build a cart with promo code support (`TALAB10`), place and track orders in real time, and manage partners via a full CRUD dashboard — all backed by **Node.js, Express, and MongoDB** with Light & Dark theme support.

---

## Team Members

> Fill in your team's actual names, student IDs, and main contributions before submitting.

| Full Name | Student ID | Main Contribution |
| :--- | :--- | :--- |
| Member 1 | `XXXXXXXX` | Backend setup, Mongoose models (`Partner`, `Order`), and `seed.js` |
| Member 2 | `XXXXXXXX` | Express REST API routes & validation (`server.js`) |
| Member 3 | `XXXXXXXX` | Landing page API integration & Cart/Tracking (`index.html`, `app.js`) |
| Member 4 | `XXXXXXXX` | Listing & Details pages (`partners.html`, `partner-details.html`) |
| Member 5 | `XXXXXXXX` | Manage Partners & Orders pages (`manage.html`, `orders.html`) |

---

## Tech Stack

- **Front-End:** HTML5, CSS3 (Light & Dark themes via CSS custom properties), Vanilla JavaScript (`fetch()` API)
- **Back-End:** Node.js, Express.js, Mongoose ODM, `cors`, `dotenv`
- **Database:** MongoDB

---

## Project Structure

```text
project web/
├── .gitignore
├── README.md
├── backend/
│   ├── models/
│   │   ├── Partner.js      # Main collection (restaurants & stores)
│   │   └── Order.js        # Second collection (visitor orders)
│   ├── data.js             # Seed data (12 realistic partners + 2 sample orders)
│   ├── seed.js             # Database seeder script
│   ├── server.js           # Express server & API routes
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── index.html          # Phase 1 landing page (connected to API)
    ├── partners.html       # Listing page (all partners with filters)
    ├── partner-details.html# Single partner details & full menu
    ├── manage.html         # Add, edit, and delete partners
    ├── orders.html         # Create order form & live orders list
    ├── styles.css          # Light & Dark theme styles
    ├── shared.js           # Shared theme, toast & cart helpers
    ├── app.js              # Landing page API logic
    ├── partners.js         # Listing page logic
    ├── partner-details.js  # Details page logic
    ├── manage.js           # Manage CRUD page logic
    └── orders.js           # Orders form & table logic
```

---

## How to Run

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas URI)

### Environment Variables
Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/nassayeh_delivery
```

### Commands
Run the following commands inside the `backend/` folder:

```bash
cd backend
npm install
npm run seed
npm run dev
```

Then open your browser at: **http://localhost:5000**

---

## API Routes

### Partners (Main Collection)
| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/api/partners` | Get all partners (supports `?category=`, `?search=`, `?freeDelivery=true`) |
| `GET` | `/api/partners/:id` | Get a single partner by ID (`400` invalid ID, `404` not found) |
| `POST` | `/api/partners` | Create a new partner (`400` if required fields are missing) |
| `PUT` | `/api/partners/:id` | Update an existing partner (`400` invalid/missing, `404` not found) |
| `DELETE` | `/api/partners/:id` | Delete a partner (`400` invalid ID, `404` not found) |

### Orders (Second Collection)
| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/api/orders` | Get all orders (supports `?orderCode=` filter) |
| `POST` | `/api/orders` | Create a new order (`400` if required fields or items are missing) |
| `PATCH` | `/api/orders/:id/advance` | Advance an order's live tracking stage |

---

## Screenshots (Light & Dark)

> Add screenshots of your main pages in Light and Dark mode before final submission (e.g., `docs/landing-light.png`, `docs/landing-dark.png`).

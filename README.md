# 📦 Inventory Management System

A full-stack MERN product inventory system with paginated listing, filtering, and full CRUD management.

---

## 🚀 Features

- **Product Catalog** — Browse all products in a responsive 3-column card grid with a blue gradient search/filter header
- **Search & Filter** — Real-time debounced search by name and multi-select category filtering
- **Manage Inventory** — Compact table-style product list with inline edit/delete actions
- **Full CRUD** — Create, read, update, and delete products via a modal form
- **Character Validation** — Live counters for name (max 100) and description (max 2000) with color-coded warnings on both frontend and backend
- **Pagination** — Persistent round-button pagination with "Showing X–Y out of Z" range display (12 items per page)
- **Categories** — Multi-select floating dropdown that opens above or below based on available viewport space
- **Minimal Scrollbar** — Site-wide custom thin scrollbar styling
- **Data Seeding** — Utility scripts to seed categories and 64 sample products into MongoDB

---

## 🗂️ Project Structure

```
techerudite-assesment/
├── client/                        # React frontend (Vite + Tailwind CSS)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/            # Header, Footer, ProductDetailModal
│   │   │   ├── listing/           # ProductCard
│   │   │   ├── management/        # ManageProductCard, ProductFormModal
│   │   │   └── ui/                # Button, Modal, Pagination, Skeleton, Tag, MultiSelectDropdown
│   │   ├── pages/
│   │   │   ├── ListingPage.jsx    # Public product catalog
│   │   │   └── ManagementPage.jsx # Admin inventory management
│   │   ├── services/
│   │   │   └── api.js             # Axios API service (all endpoint calls)
│   │   ├── utils/
│   │   │   ├── constants.js       # PAGE_LIMIT, CATEGORY_COLORS
│   │   │   └── validators.js      # Client-side field validation + char limits
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Global styles + custom scrollbar
│   ├── index.html
│   └── package.json
│
└── server/                        # Express backend (Node.js + MongoDB)
    ├── config/
    │   └── db.js                  # Mongoose connection
    ├── controllers/
    │   ├── listingController.js   # getProducts, getCategories
    │   └── managementController.js# createProduct, updateProduct, deleteProduct
    ├── middleware/
    │   └── errorHandler.js        # Global error handler
    ├── models/
    │   ├── Product.js             # Product schema
    │   └── Category.js            # Category schema
    ├── routes/
    │   ├── listingRoutes.js       # GET /api/listing/products, /categories
    │   └── managementRoutes.js    # POST/PUT/DELETE /api/manage/products
    ├── utils/
    │   ├── categorySeeder.js      # Seeds 8 default categories
    │   ├── productSeeder.js       # Seeds products from products.js
    │   └── products.js            # Product data list (edit to add more)
    ├── index.js                   # Express app entry point
    └── package.json
```

---

## ⚙️ Local Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier)

---

### 1. Clone the Repository

```bash
git clone https://github.com/mahesh4net/techerudite-assesment.git
cd techerudite-assesment
```

---

### 2. Setup the Backend (Server)

```bash
cd server
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/inventory
```

> Replace `MONGO_URI` with your MongoDB Atlas connection string if using cloud.

Install dependencies:

```bash
npm install
```

#### (Optional) Seed the Database

Seed categories first, then products:

```bash
node utils/categorySeeder.js
node utils/productSeeder.js
```

> Both scripts are **idempotent** — safe to run multiple times without creating duplicates.

Start the development server:

```bash
node --watch index.js
```

The server will run at **http://localhost:5000**

---

### 3. Setup the Frontend (Client)

Open a new terminal tab:

```bash
cd client
```


Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app will run at **http://localhost:5173**

---

## 🌐 API Routes

| Method   | Endpoint                        | Description              |
|----------|---------------------------------|--------------------------|
| `GET`    | `/api/listing/products`         | Paginated product list   |
| `GET`    | `/api/listing/categories`       | All categories           |
| `POST`   | `/api/manage/products`          | Create a product         |
| `PUT`    | `/api/manage/products/:id`      | Update a product         |
| `DELETE` | `/api/manage/products/:id`      | Delete a product         |

---

## 🛠️ Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, Axios     |
| Backend   | Node.js, Express 5                      |
| Database  | MongoDB, Mongoose                       |
| UI Icons  | Lucide React                            |
| Toasts    | React Hot Toast                         |
| Routing   | React Router DOM v6                     |

---

## 👤 Author

Built with ❤️ by [mahesh4net](https://github.com/mahesh4net)

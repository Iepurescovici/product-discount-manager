# Product Discount Manager

A simple full-stack application for managing products and discount rules.

## Tech Stack

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- Jest

### Frontend

- Vue 3
- TypeScript
- Vite
- Axios
- TailwindCSS

---

# Features

- Create products
- List products
- Create discount rules
- List discount rules
- Automatic price calculation
- Product validation
- Unit tests for pricing logic

Supported discount types:

- Percentage discount
- Fixed amount discount

Discounts can apply to:

- All products
- A product category
- A specific product

Discounts also support

- priority
- active/inactive state
- start date
- end date

---

# Project Structure

backend/

- controllers/
- models/
- routes/
- services/
- validation/
- tests/

frontend/

- components/
- services/

---

# Setup

## Clone repository

```bash
git clone https://github.com/Iepurescovici/product-discount-manager
```

---

## Backend

Install dependencies

```bash
cd backend
npm install
```

Create a `.env`

```text
PORT=3000
MONGO_URI=mongodb://localhost:27017/product-discount-manager
```

Run development server

```bash
npm run dev
```

Run tests

```bash
npm test
```

---

## Frontend

Install dependencies

```bash
cd frontend
npm install
```

Run

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

# API

## Products

GET

```
/products
```

GET

```
/products/:id
```

POST

```
/products
```

PUT

```
/products/:id
```

---

## Discounts

GET

```
/discounts
```

POST

```
/discounts
```

DELETE

```
/discounts/:id
```

---

# Design Decisions

The project intentionally keeps the architecture simple.

The backend follows a common Express structure:

- Routes
- Controllers
- Models
- Services

Business logic is separated into `pricingService.ts`, while controllers are responsible only for handling HTTP requests and responses.

MongoDB was chosen because the assignment does not require complex relationships between entities and Mongoose provides simple schema validation.

The frontend uses Vue 3 Composition API with TypeScript. Components are separated by responsibility (forms and tables), making them reusable and easy to understand.

TailwindCSS was chosen to quickly create a clean UI without writing custom CSS.

---

# Trade-offs

To keep the project simple:

- no authentication
- no pagination
- no state management library (Pinia/Vuex)
- no Docker
- no deployment configuration

Discount calculation currently always evaluates all active discounts for a product and selects the best valid discount.

---

# Testing

Pricing logic is covered with Jest unit tests.

The following scenarios are tested:

- no discount
- percentage discount
- fixed amount discount
- highest priority discount
- price never below zero

---

# Future Improvements

Given more time, I would add:

- Product details dialog (using GET /products/:id)
- Delete products
- Edit products
- Edit discounts
- Search products
- Category filters
- Sorting by price
- Automatic table refresh after every operation
- Toast notifications instead of alerts
- Confirmation dialogs before deleting
- Better form validation
- Responsive mobile layout
- Loading indicators
- Better error handling
- Integration tests
- Docker support
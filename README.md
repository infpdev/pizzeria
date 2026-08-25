# Pizzeria

A MERN full-stack pizza ordering application built as a capstone project.

**Live Demo:** https://pizzeria-production-9634.up.railway.app/

Users can:
- Browse a menu of predefined pizzas
- Build custom pizzas by choosing additional toppings
- Add pizzas to a persistent shopping cart
- Adjust quantities and toppings
- Place orders with an automatically calculated subtotal, 5% GST, and total

No account is required — carts are associated with anonymous user sessions.

| Layer    | Tech                                                                 |
| -------- | -------------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, React Router |
| Backend  | Node.js, Express 5, TypeScript (run via `tsx`)                       |
| Database | MongoDB via Mongoose 9 (Atlas or local instance)                     |

## Prerequisites

- Node.js 18+ and npm
- A MongoDB connection string — either MongoDB Atlas or a local MongoDB instance

## Running the Application

Install the frontend dependencies and build the frontend:

```bash
npm install
npm run build
```

Then install the server dependencies and start the Express server:

```bash
cd server
npm install
npm run dev
```


## Pages & Routes

- `/` — Home page with featured pizzas, navigation, and information about the pizzeria.
- `/order` — Browse the available pizzas and add them to the cart.
- `/build` — Build a custom pizza by selecting a base pizza and additional toppings.
- `/cart` — Review cart items, modify quantities or toppings, and place an order.

The backend exposes REST API routes under `/api` for pizzas, ingredients, and cart operations.

## REST API

Base URL: `/api`

| Endpoint                  | Method(s)    | Purpose                                        |
| ------------------------- | ------------ | ---------------------------------------------- |
| `/health`                 | GET          | Liveness check                                 |
| `/pizzas`                 | GET          | Menu catalog                                   |
| `/ingredients`            | GET          | Available toppings                             |
| `/cart`                   | GET          | Fetch the session's cart                       |
| `/cart/items`             | POST         | Add `{ pizzaId, quantity, ingredientIds[] }`   |
| `/cart/items/:cartItemId` | PUT / DELETE | Update quantity/toppings or remove a line item |
| `/cart`                   | DELETE       | Clear the cart                                 |

## Project Structure

```text
pizzeria/
├── public/          # Images and static assets
├── src/             # React frontend
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── context/
│   └── types/
├── server/          # Express + MongoDB backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── seed/
├── package.json
└── vite.config.ts
```
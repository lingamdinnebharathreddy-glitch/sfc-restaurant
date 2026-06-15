# System Architecture & Design

The SFC Family Restaurant platform is architected as a modern, decoupled Single Page Application (SPA) backed by a robust RESTful API and real-time WebSockets.

## 🏗 High-Level Architecture

```mermaid
graph TD
    Client[React Frontend] <-->|HTTP REST| API[Express API Gateway]
    Client <-->|Socket.io| WS[WebSocket Server]
    API <--> DB[(MongoDB / Memory Fallback)]
    API <--> Payment[Razorpay Gateway]
```

### 1. Frontend Layer (React + Vite)
- **State Management:** React Context API (`CartContext`) is used to manage global state such as the shopping cart, total amounts, and temporary user preferences.
- **Routing:** `react-router-dom` handles client-side routing, protected by Higher Order Components (HOCs) that check for valid JWTs before rendering secure routes (e.g., Admin Dashboard, Checkout).
- **Styling:** Custom CSS modules using a standardized design system (Crimson Red `#d90429`, Dark `#222`) avoiding bloated utility frameworks to ensure lightning-fast CSS parsing.

### 2. Backend Layer (Node.js + Express)
- **Stateless Authentication:** JSON Web Tokens (JWT) are issued upon login and verified via the `protect` middleware on secure routes. Roles are embedded in the database user model (`customer`, `admin`, `delivery_partner`).
- **Real-Time Engine:** `socket.io` runs concurrently on the Express server.
  - When an order is saved, `req.app.get('io').emit('newOrder')` broadcasts to the Admin.
  - When an Admin updates a status, `emit('orderStatusUpdated')` pushes the new state to the specific customer's profile.

### 3. Database Layer (MongoDB)
- **Primary:** MongoDB Atlas cluster accessed via `mongoose`.
- **Development Fallback:** `mongodb-memory-server` intercepts failed Atlas connections in `server.js` and automatically boots a local RAM-based database. It securely seeds a default catalog and test users to ensure zero-friction development.

## 🗄️ Database Schema Models

### User Schema
| Field | Type | Description |
|-------|------|-------------|
| name | String | Full name |
| email | String | Unique identifier |
| password | String | Bcrypt-hashed password |
| role | Enum | `customer`, `admin`, `delivery_partner` |

### MenuItem Schema
| Field | Type | Description |
|-------|------|-------------|
| name | String | Name of the dish |
| category | String | e.g., Pizzas, Shakes |
| price | Number | Base price in INR |
| countInStock | Number | Inventory tracking |
| isFeatured | Boolean | Flag for marketing highlights |

### Order Schema
| Field | Type | Description |
|-------|------|-------------|
| user | ObjectId | Reference to User model |
| orderItems | Array | Snapshot of cart items |
| totalPrice | Number | Final calculated total |
| status | Enum | `Order Received`, `Preparing`, `Out For Delivery`, `Delivered` |
| paymentMethod | Enum | `Cash On Delivery`, `Online Payment` |

# SFC Family Restaurant Platform

![SFC Logo](./frontend/public/logo.png)

A comprehensive, full-stack restaurant management and food ordering platform built for SFC Family Restaurant. The platform bridges the gap between hungry customers, restaurant administrators, and delivery partners through real-time updates and seamless web interfaces.

## 🌟 Key Features

### 🛒 Customer Experience
* **Dynamic Menu:** Browse categories including Pizzas, Burgers, Shakes, and Combos with high-quality imagery.
* **Modern Checkout:** Apply dynamic coupons (e.g., `SFC10`, `WELCOME50`) and see real-time price breakdowns.
* **Real-Time Order Tracking:** View live status updates (Order Received → Preparing → Out For Delivery → Delivered) powered by WebSockets.
* **Secure Authentication:** JWT-secured accounts for saving addresses and reviewing past orders.

### 👑 Admin Dashboard
* **Real-Time Order Ticker:** New orders instantly pop up without page refreshes.
* **Inventory Control:** Modify stock levels; items automatically flag as "Out of Stock" or "Low Stock".
* **Marketing Engine:** Generate custom percentage or flat-rate discount coupons.
* **Analytics Engine:** Track daily revenue, weekly order volume, and top-selling menu items.

### 🛵 Delivery Partner Portal
* **Live Assignments:** View pending deliveries and mark them as delivered instantly.
* **Earning Tracking:** Monitor successful deliveries and track daily earnings.

## 🛠 Tech Stack
* **Frontend:** React.js, Vite, Context API, CSS3 (Custom Design System)
* **Backend:** Node.js, Express.js, Socket.io
* **Database:** MongoDB (Atlas for Production, `mongodb-memory-server` fallback for local dev)
* **Payments:** Razorpay Integration (Test Mode)

## 🚀 Quick Start Guide

### Prerequisites
* Node.js (v18+ recommended)
* NPM or Yarn

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
*Note: The backend automatically spins up an in-memory database and seeds it with default users and 74 menu items if the Atlas cluster is unavailable.*

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will be running at `http://localhost:5173`.

## 🔐 Default Test Credentials

**Admin Access**
- Email: `admin@sfc.com`
- Password: `admin123`

**Customer Access**
- Email: `customer@sfc.com`
- Password: `customer123`

## 📁 Documentation Architecture
For deeper technical insights, please refer to the adjoining documentation:
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design, data flow, and WebSocket lifecycles.
- [API_SPECS.md](./API_SPECS.md) - Detailed breakdown of all RESTful API endpoints.

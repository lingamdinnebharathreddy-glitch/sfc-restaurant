# RESTful API Specifications

All backend requests should be made to `http://localhost:5000/api` (or the equivalent production domain). 
Endpoints marked as **Private** require a valid JWT passed in the `Authorization` header as a Bearer token.

---

## Authentication & Users (`/api/auth`)

### `POST /api/auth/register`
- **Description:** Register a new customer.
- **Body:** `{ "name": "...", "email": "...", "phone": "...", "password": "..." }`
- **Response:** User object with JWT token.

### `POST /api/auth/login`
- **Description:** Authenticate a customer.
- **Body:** `{ "email": "...", "password": "..." }`
- **Response:** User object with JWT token.

### `POST /api/auth/admin/login`
- **Description:** Authenticate an administrator. Fails if user role is not `admin`.
- **Body:** `{ "email": "...", "password": "..." }`
- **Response:** Admin object with JWT token.

---

## Orders (`/api/orders`)

### `POST /api/orders`
- **Description:** Place a new food order. Emits `newOrder` WebSocket event globally.
- **Access:** Private (Customer)
- **Body:** 
  ```json
  {
    "orderItems": [...],
    "shippingAddress": { "address": "..." },
    "phone": "9999999999",
    "paymentMethod": "Cash On Delivery",
    "totalPrice": 1250,
    "discountAmount": 50,
    "couponApplied": "WELCOME50"
  }
  ```

### `GET /api/orders/myorders`
- **Description:** Fetch all historical orders for the currently authenticated user.
- **Access:** Private (Customer)

### `GET /api/orders`
- **Description:** Fetch all orders in the system.
- **Access:** Private (Admin)

### `PUT /api/orders/:id/status`
- **Description:** Update the status of an order. Emits `orderStatusUpdated` WebSocket event.
- **Access:** Private (Admin)
- **Body:** `{ "status": "Preparing" }`

### `GET /api/orders/analytics`
- **Description:** Fetch high-level analytics including total revenue, daily orders, and most ordered products for rendering dashboard graphs.
- **Access:** Private (Admin)

---

## Menu & Inventory (`/api/menu`)

### `GET /api/menu`
- **Description:** Fetch the full restaurant menu.
- **Access:** Public

### `PUT /api/menu/:id`
- **Description:** Update menu item parameters (e.g., stock count, price, featured flag).
- **Access:** Private (Admin)
- **Body:** `{ "countInStock": 5 }` or `{ "isFeatured": true }`

---

## Marketing (`/api/marketing`)

### `POST /api/marketing/coupons`
- **Description:** Create a new promotional coupon.
- **Access:** Private (Admin)
- **Body:** `{ "code": "SUMMER10", "discountType": "percentage", "discountValue": 10 }`

### `POST /api/marketing/apply-coupon`
- **Description:** Validate a coupon code and calculate the discount against an order total.
- **Access:** Private (Customer)
- **Body:** `{ "code": "SUMMER10", "orderTotal": 1000 }`
- **Response:** `{ "discountAmount": 100, "coupon": {...} }`

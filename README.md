# MobiStore - Flagship Mobile Selling E-Commerce Application

A full-stack, enterprise-grade mobile phone selling e-commerce application powered by **Spring Boot**, **React 19**, and a **MySQL** database (`ecommerce_auth_db`).

---

## 📱 Features

- **User Authentication**:
  - **Registration Page (`/signup`)**: Custom/Auto Customer ID, Username, Email, Phone Number, Password, and real-time password strength meter.
  - **Login Page (`/login`)**: Secure authentication against MySQL `users` table, password show/hide toggle, and quick demo credentials.
  - **Secure Sessions**: JWT tokens transmitted via `HttpOnly`, `SameSite=Lax` cookies with Spring Security 6.
- **Mobile Catalog & Brand Filtering**:
  - Flagship smartphones: Apple iPhone, Samsung Galaxy, Google Pixel, OnePlus, Xiaomi, and fast chargers/accessories.
  - All pricing in **Indian Rupees (₹ - INR)** formatted using standard Indian numbering format (e.g., ₹1,34,900, ₹79,900).
  - Filter by Brand tabs with instant reactive updates.
  - Live search bar querying by smartphone model, chipset, or storage.
  - Sorting by Price (Low to High, High to Low), Top Rated, or Highest Stock.
- **Device Specifications Sheet Modal**:
  - Detailed spec breakdown: Processor & GPU, Display & Refresh rate, Pro Camera system, Battery & Charging speed.
  - Interactive color finish selector & storage variant selector (128GB, 256GB, 512GB, 1TB).
- **Cart & Order Processing**:
  - Slide-out mobile shopping cart drawer with quantity adjustments.
  - Free express delivery qualification.
  - Checkout modal with delivery address details and payment method selection (Cash on Delivery, Credit/Debit Card, UPI).
  - Real-time stock decrementing in MySQL upon order confirmation.
  - Order history tracking modal itemizing past purchases.

---

## 🗄️ Database Architecture (`ecommerce_auth_db`)

- `users`: Customer authentication data with BCrypt password hashing.
- `categories`: Mobile brands (`Apple iPhone`, `Samsung Galaxy`, `Google Pixel`, `OnePlus`, `Xiaomi`, `Mobile Accessories`).
- `products`: Smartphone catalog with specifications, price, stock, and ratings.
- `product_images`: HD smartphone image URLs and primary cover tags.
- `orders`: Order totals, customer IDs, and completion timestamps.
- `order_items`: Purchased phones, quantities, and price per unit.
- `jwt_tokens`: Valid session tokens for stateless security with revocation.

---

## 🚀 How to Run

### Backend (Spring Boot 3.3.4 + Java 21)
```bash
cd C:\Users\ranip\.gemini\antigravity\scratch\ecommerce-auth\RegLogBackendApp
.\mvnw.cmd spring-boot:run
```
- Port: `http://localhost:8080`

### Frontend (React 19 + Vite)
```bash
cd C:\Users\ranip\.gemini\antigravity\scratch\ecommerce-auth\RegLogFrontendApp
npm run dev
```
- Port: `http://localhost:5173`

---

## 🔑 Test Credentials

| Username | Password | Role |
| :--- | :--- | :--- |
| `demouser` | `Password123` | Customer |
| `ranipatil` | `Rani@2026` | Customer |
| `test_shopper` | `shopper123` | Customer |

*Or click **Register New Account** on the login page to create a new customer in MySQL.*

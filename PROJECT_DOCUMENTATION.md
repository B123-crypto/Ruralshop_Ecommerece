# RuralShop E-Commerce Project Documentation

## Project Overview
RuralShop is a full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). It includes features for user authentication, product management, shopping cart, order management, and payment processing via Stripe.

---

## Table of Contents
1. [Project Structure](#project-structure)
2. [Server-Side Code](#server-side-code)
3. [Client-Side Code](#client-side-code)
4. [API Endpoints](#api-endpoints)
5. [Database Models](#database-models)
6. [Key Features](#key-features)

---

## Project Structure

```
ruralshope_commerece/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   ├── store/        # Redux store slices
│   │   ├── provider/     # React Context providers
│   │   ├── route/       # React Router configuration
│   │   ├── common/      # Shared API configurations
│   │   └── assets/      # Static assets (images)
│   ├── .env             # Environment variables
│   └── package.json     # Client dependencies
├── server/               # Express Backend
│   ├── controllers/      # Request handlers
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── middleware/      # Express middleware
│   ├── config/          # Configuration files
│   ├── utils/           # Utility functions
│   ├── .env             # Environment variables
│   └── package.json     # Server dependencies
└── README.md
```

---

## Server-Side Code

### Entry Point: `server/index.js`
The main server file that:
- Sets up Express app with CORS, JSON parsing, cookies
- Connects to MongoDB using `connectDB()`
- Registers all route handlers
- Starts server on port 8080

**Key Middleware:**
- `cors` - Enables cross-origin requests with credentials
- `express.json()` - Parses JSON request bodies
- `cookie-parser` - Handles HTTP cookies
- `helmet` - Security headers
- `morgan` - HTTP request logging

### Database Models

#### 1. User Model (`server/models/user.model.js`)
Stores user information with fields:
- `name`, `email`, `password` (hashed)
- `avatar` - Profile picture URL
- `mobile` - Contact number
- `refresh_token` - JWT for token refresh
- `verify_email` - Email verification status
- `last_login_date` - Track login activity
- `status` - Account status (Active/Inactive/Suspended)
- `address_details` - References to Address documents
- `shopping_cart` - References to CartProduct documents
- `orderHistory` - References to Order documents
- `forgot_password_otp` - OTP for password reset
- `role` - USER or ADMIN

#### 2. Product Model (`server/models/product.model.js`)
E-commerce product schema:
- `name`, `image[]`, `category[]`, `subCategory[]`
- `unit` - Measurement unit (kg, piece, etc.)
- `stock` - Available quantity
- `price` - Base price
- `discount` - Discount percentage
- `description` - Product description
- `more_details` - Additional specifications
- `publish` - Visibility status

#### 3. Category Model (`server/models/category.model.js`)
Product categories:
- `name` - Category name
- `image` - Category image URL

#### 4. SubCategory Model (`server/models/subCategory.model.js`)
Sub-categories linked to categories:
- `name`, `image`
- `category[]` - Reference to parent category

#### 5. CartProduct Model (`server/models/cartproduct.model.js`)
Shopping cart items:
- `productId` - Reference to Product
- `quantity` - Item quantity
- `userId` - Reference to User

#### 6. Address Model (`server/models/address.model.js`)
User delivery addresses:
- `address_line`, `city`, `state`, `pincode`, `country`
- `mobile` - Contact for delivery
- `status` - Active/inactive
- `userId` - Reference to User

#### 7. Order Model (`server/models/order.model.js`)
Order records:
- `userId`, `orderId`, `productId`
- `product_details` - Name and images
- `paymentId`, `payment_status`
- `delivery_address` - Reference to Address
- `subTotalAmt`, `totalAmt`
- `invoice_receipt`

### API Routes

#### User Routes (`server/route/user.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/user/register` | Register new user |
| POST | `/api/user/verify-email` | Verify email address |
| POST | `/api/user/login` | User login |
| GET | `/api/user/logout` | User logout (auth required) |
| PUT | `/api/user/upload-avatar` | Upload profile picture |
| PUT | `/api/user/update-user` | Update user details |
| PUT | `/api/user/forgot-password` | Request password reset |
| PUT | `/api/user/verify-forgot-password-otp` | Verify OTP |
| PUT | `/api/user/reset-password` | Reset password |
| POST | `/api/user/refresh-token` | Refresh access token |
| GET | `/api/user/user-details` | Get user details |

#### Category Routes (`server/route/category.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/category/add-category` | Add category (admin) |
| GET | `/api/category/get` | Get all categories |
| PUT | `/api/category/update` | Update category |
| DELETE | `/api/category/delete` | Delete category |

#### Product Routes (`server/route/product.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/product/create` | Create product (admin) |
| POST | `/api/product/get` | Get products (with pagination) |
| POST | `/api/product/get-product-by-category` | Get by category |
| POST | `/api/product/get-pruduct-by-category-and-subcategory` | Get by category & subcategory |
| POST | `/api/product/get-product-details` | Get product details |
| PUT | `/api/product/update-product-details` | Update product (admin) |
| DELETE | `/api/product/delete-product` | Delete product (admin) |
| POST | `/api/product/search-product` | Search products |

#### Cart Routes (`server/route/cart.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/cart/create` | Add to cart |
| GET | `/api/cart/get` | Get cart items |
| PUT | `/api/cart/update-qty` | Update quantity |
| DELETE | `/api/cart/delete-cart-item` | Remove from cart |

#### Address Routes (`server/route/address.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/address/create` | Add address |
| GET | `/api/address/get` | Get addresses |
| PUT | `/api/address/update` | Update address |
| DELETE | `/api/address/disable` | Disable address |

#### Order Routes (`server/route/order.route.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/order/cash-on-delivery` | COD order |
| POST | `/api/order/checkout` | Stripe checkout |
| POST | `/api/order/webhook` | Stripe webhook |
| GET | `/api/order/order-list` | Get orders |

### Middleware

#### Auth Middleware (`server/middleware/auth.js`)
- Verifies JWT token from cookies or Authorization header
- Attaches `userId` to request object
- Returns 401 if unauthorized

#### Admin Middleware (`server/middleware/Admin.js`)
- Checks if user role is ADMIN
- Returns 400 if not admin

### Utility Functions

#### Token Generation
- `generatedAccessToken.js` - Creates 5-hour JWT access token
- `generatedRefreshToken.js` - Creates 7-day JWT refresh token
- `generatedOtp.js` - Generates 6-digit OTP

#### Email Templates
- `verifyEmailTemplate.js` - HTML for email verification
- `forgotPasswordTemplate.js` - HTML for password reset

#### Image Upload
- `uploadImageClodinary.js` - Uploads images to Cloudinary

---

## Client-Side Code

### Entry Point: `client/src/main.jsx`
- Creates React root
- Wraps app with Redux Provider and GlobalProvider
- Uses React Router for navigation

### Routing: `client/src/route/index.jsx`
Defines application routes:
- `/` - Home page
- `/search` - Search page
- `/login` - Login page
- `/register` - Registration page

### Redux Store (`client/src/store/`)
State management using Redux Toolkit:

#### 1. userSlice.js
Manages user state:
- User details (id, name, email, avatar, etc.)
- Actions: `setUserDetails`, `logout`, `updatedAvatar`

#### 2. productSlice.js
Manages product state:
- Categories, subcategories, products
- Actions: `setAllCategory`, `setAllSubCategory`, `setLoadingCategory`

#### 3. cartProduct.js
Manages shopping cart:
- Cart items array
- Action: `handleAddItemCart`

#### 4. addressSlice.js
Manages user addresses:
- Address list
- Action: `handleAddAddress`

#### 5. orderSlice.js
Manages orders:
- Order array
- Action: `setOrder`

### Context Provider: `client/src/provider/GlobalProvider.jsx`
Global state management with React Context:
- Cart operations (fetch, update, delete)
- Address fetching
- Order fetching
- Total price and quantity calculations

### API Configuration: `client/src/Common/SummaryApi.js`
Central API endpoint definitions:
- Base URL from environment variable
- All API endpoints with method and URL

### Utility Functions

#### Axios Setup (`client/src/utils/Axios.js`)
- Configured with base URL and credentials
- Request interceptor adds Authorization header
- Response interceptor handles 401 errors and token refresh

#### API Helper Functions
- `fetchUserDetails.js` - Fetch current user
- `addToCartProduct.js` - Add to cart / get cart items
- `isAdmin.js` - Check if user is admin
- `DisplayPriceInRupees.js` - Format price in INR
- `PriceWithDiscount.js` - Calculate discounted price
- `valideURLConvert.js` - Convert name to URL-friendly format
- `UploadImage.js` - Upload image to server
- `AxiosToastError.js` - Display error toasts
- `SuccessAlert.js` - Show success alerts

### Key Pages

#### 1. Login Page (`client/src/pages/Login.jsx`)
- Email and password input
- Password visibility toggle
- Form validation
- Login API call
- Stores tokens in localStorage
- Redirects to home on success

#### 2. Register Page (`client/src/pages/Register.jsx`)
- Name, email, password, confirm password
- Password matching validation
- Registration API call

#### 3. Home Page (`client/src/pages/Home.jsx`)
- Banner display
- Category navigation
- Products by category display

### Key Components

#### Header (`client/src/components/Header.jsx`)
- Logo display
- Search functionality
- User menu (login/profile)
- Shopping cart display
- Mobile responsive

#### UserMenu (`client/src/components/UserMenu.jsx`)
- User account options
- Admin links (category, subcategory, products)
- My Orders, Save Address
- Logout functionality

#### DisplayCartItem (`client/src/components/DisplayCartitem.jsx`)
- Cart items display
- Quantity adjustment
- Price calculations
- Checkout navigation

#### CardProduct (`client/src/components/CardProduct.jsx`)
- Product image
- Name, unit, price
- Discount display
- Add to cart button
- Stock status

#### AddToCartButton (`client/src/components/AddToCartButton.jsx`)
- Add to cart functionality
- Quantity increment/decrement
- Loading states

#### CategoryWiseProductDisplay (`client/src/components/CategoryWiseProductDisplay.jsx`)
- Horizontal product scroll
- Category product loading
- Navigation to product list

---

## Database Configuration

### MongoDB Connection (`server/config/connectDB.js`)
- Connects to MongoDB using MONGODB_URI from .env
- Logs connection status
- Exits process on connection failure

---

## Email Service

### Resend Integration (`server/config/sendEmail.js`)
- Uses Resend API for transactional emails
- Sends from configured domain
- Used for:
  - Email verification
  - Password reset

---

## Payment Integration

### Stripe Configuration (`server/config/stripe.js`)
- Stripe payment gateway integration
- Checkout session creation
- Webhook handling for payment confirmation

---

## Environment Variables

### Server (.env)
```
PORT=8080
VITE_API_URL=http://localhost:8080
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/ruralshopDB
RESEND_API=your_resend_api_key
SECRET_KEY_ACCESS_TOKEN=your_secret_key
SECRET_KEY_REFRESH_TOKEN=your_refresh_key
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET_KEY=your_cloudinary_secret
```

### Client (.env)
```
VITE_API_URL=http://localhost:8080
```

---

## Technology Stack

### Frontend
- **React 19** - UI framework
- **React Router DOM 7** - Client-side routing
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Backend
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JSON Web Token** - Authentication
- **Bcryptjs** - Password hashing
- **Cookie Parser** - Cookie handling
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security
- **Morgan** - Logging
- **Resend** - Email service
- **Stripe** - Payment processing
- **Cloudinary** - Image storage

---

## Security Features
1. JWT-based authentication
2. Password hashing with bcrypt
3. HTTP-only cookies for tokens
4. CORS configuration
5. Helmet security headers
6. Admin-only routes middleware

---

## Summary
This is a complete e-commerce solution with:
- User authentication (register, login, logout, password reset)
- Product management (categories, subcategories, products)
- Shopping cart functionality
- Order management (COD and Stripe payments)
- Admin dashboard for product/category management
- Responsive design with Tailwind CSS

The application follows modern web development practices with clear separation of concerns between frontend and backend.

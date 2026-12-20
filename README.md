# Lootify – Game Currency Marketplace

### Full Stack Web Development – Lab 12

Lootify is a full-stack e-commerce web application that allows gamers to browse and order virtual currencies and digital gaming credits for popular video games.

The application uses React for the frontend, ASP.NET Core Web API for the backend, PostgreSQL for persistent data storage, and Axios for frontend-backend communication.

---

## Lab Objective

The primary objective of Lab 12 is to integrate the frontend and backend using **Axios** and implement efficient HTTP communication between the React application and RESTful APIs.

The implementation covers:

- Installing and configuring Axios.
- Creating a centralized API client.
- Performing GET, POST, PUT, and DELETE requests.
- Sending and receiving JSON data.
- Handling API responses and errors.
- Maintaining authenticated sessions through cookies.
- Connecting frontend components to a PostgreSQL-backed API.

---

## Features

### User Authentication
- User registration
- User login and logout
- Password hashing
- Cookie-based authentication
- Persistent user sessions
- Form validation

### Product Marketplace
- Dynamic product listing
- Product search
- Category-based filtering
- Individual product details
- Prices displayed in PKR

### Shopping Cart
- Add products to cart
- Update product quantities
- Remove individual products
- Clear shopping cart
- Automatic subtotal calculation
- Separate carts for guests and registered users

### Checkout and Orders
- Customer information validation
- Platform and region selection
- Automatic service fee calculation
- Order placement
- Order history
- Order status tracking
- Automatic cart clearing after successful checkout

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Page structure |
| CSS3 | Custom styling |
| Bootstrap 5 | Responsive layouts |
| Vite 8 | Development server and build tool |
| Axios | HTTP requests and API integration |
| ASP.NET Core 8 | Backend REST API |
| C# | Backend programming language |
| PostgreSQL | Relational database |
| Npgsql | PostgreSQL database connectivity |
| pgAdmin 4 | Database management |
| Git & GitHub | Version control |

---

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios HTTP Client]
    C -->|HTTP Requests| D[ASP.NET Core Web API]
    D --> E[Business Logic and Services]
    E --> F[Npgsql]
    F --> G[(PostgreSQL Database)]
    G --> F
    F --> E
    E --> D
    D -->|JSON Responses| C
    C --> B
```

### Application Flow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the ASP.NET Core API.
3. The backend validates the incoming request.
4. Application services perform database operations using Npgsql.
5. PostgreSQL stores or retrieves the required data.
6. The backend returns a JSON response.
7. React updates the user interface with the received data.

---

## Axios Integration

Axios provides centralized communication between the frontend and backend. All storefront API requests are managed through the `store.js` file.

### Installation

```bash
npm install axios
```

Axios is already included in the project dependencies and is installed automatically when running `npm ci`.

### Axios Configuration

```javascript
import axios from 'axios';

const storeHost = location.hostname === '127.0.0.1'
  ? '127.0.0.1'
  : 'localhost';

const api = axios.create({
  baseURL: `http://${storeHost}:3000`,
});
```

### HTTP Methods Implemented

| Method | Operation | Example |
|--------|-----------|---------|
| GET | Retrieve data | Fetch products |
| POST | Create data | Add an item to the cart |
| PUT | Update data | Update cart quantity |
| DELETE | Remove data | Remove a cart item |

### GET Request

Retrieve all available products.

```javascript
const products = await storeRequest('/products');
```

### POST Request

Add a product to the shopping cart.

```javascript
await storeRequest('/cart', {
  method: 'POST',
  data: {
    productId: 1,
    quantity: 2
  }
});
```

### PUT Request

Update the quantity of a cart item.

```javascript
await storeRequest('/cart/1', {
  method: 'PUT',
  data: {
    quantity: 5
  }
});
```

### DELETE Request

Remove a product from the shopping cart.

```javascript
await storeRequest('/cart/1', {
  method: 'DELETE'
});
```

### Axios Features Implemented

- Centralized base URL configuration
- Automatic JSON serialization
- Automatic JSON response parsing
- Asynchronous requests using `async/await`
- API error handling
- Cookie-based session support through `withCredentials`
- Request cancellation using `AbortController`
- Handling empty HTTP 204 responses

---

## Project Structure

```text
Lab-12/
│
├── backend/
│   ├── dotnet/
│   │   ├── Program.cs
│   │   ├── AccountEndpoints.cs
│   │   ├── AccountService.cs
│   │   ├── ShoppingEndpoints.cs
│   │   ├── StoreService.cs
│   │   ├── StoreSchema.sql
│   │   └── Lootify.Api.csproj
│   │
│   ├── src/                    # Previous NestJS implementation
│   └── server.js               # Legacy Express implementation
│
├── src/
│   ├── main.jsx
│   ├── HomePage.jsx
│   ├── AccountPage.jsx
│   ├── CataloguePages.jsx
│   ├── ShoppingPages.jsx
│   ├── components.jsx
│   ├── catalogue.js
│   └── hooks.js
│
├── index.html
├── products.html
├── product.html
├── cart.html
├── checkout.html
├── orders.html
├── login.html
├── signup.html
│
├── store.js
├── style.css
├── vite.config.mjs
├── package.json
├── package-lock.json
├── TEST_CASES.md
├── README.md
└── Product image assets
```

The active backend implementation is located in `backend/dotnet/`.

---

## Database Design

The application uses PostgreSQL for persistent data storage.

### Database Configuration

| Property | Value |
|----------|-------|
| Database Name | `project_db` |
| Database Server | PostgreSQL |
| Host | `localhost` |
| Default Port | `5432` |
| Default Username | `postgres` |
| Database Provider | Npgsql |

### Database Tables

| Table | Description |
|-------|-------------|
| `users` | Stores registered users and hashed passwords |
| `products` | Stores game currency products and prices |
| `categories` | Stores available product categories |
| `carts` | Maintains individual user and guest carts |
| `cart_items` | Stores products and quantities in each cart |
| `orders` | Stores customer details, purchased items and order totals |

The backend automatically initializes the database schema and inserts missing starter products and categories during startup.

Checkout uses a database transaction to save the order and clear the shopping cart together.

---

## Installation and Setup

### Prerequisites

Install the following software before running the project.

- [Node.js](https://nodejs.org/) – Version 22.12 or later
- [.NET 8 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0)
- [PostgreSQL](https://www.postgresql.org/download/)
- [pgAdmin 4](https://www.pgadmin.org/download/)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/) (Optional)

### Step 1 – Clone the Repository

```bash
git clone https://github.com/MoeedRaza/Lab-12.git
```

```bash
cd Lab-12
```

### Step 2 – Install Frontend Dependencies

```bash
npm ci
```

### Step 3 – Create the Database

Open pgAdmin 4 and create a database named `project_db`.

Alternatively, execute the following SQL query while connected to an existing database.

```sql
CREATE DATABASE project_db;
```

Skip this step if the database already exists.

Ensure that the PostgreSQL service is running and the database user has permission to create and modify tables.

### Step 4 – Configure and Run the Backend

Open a terminal in the project root.

```bash
cd backend/dotnet
```

Configure the PostgreSQL connection string using the command appropriate for your terminal.

#### Windows Command Prompt (CMD)

```cmd
set "ConnectionStrings__Store=Host=localhost;Port=5432;Database=project_db;Username=postgres;Password=YOUR_PASSWORD"
```

#### Windows PowerShell

```powershell
$env:ConnectionStrings__Store = 'Host=localhost;Port=5432;Database=project_db;Username=postgres;Password=YOUR_PASSWORD'
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

Build and start the backend in the same terminal.

```bash
dotnet build
```

```bash
dotnet run --urls http://localhost:3000
```

Expected output:

```text
Now listening on: http://localhost:3000
Application started. Press Ctrl+C to shut down.
```

If the `dotnet` command is unavailable in Windows CMD, use the full installation path.

```cmd
"C:\Program Files\dotnet\dotnet.exe" run --urls http://localhost:3000
```

### Step 5 – Run the Frontend

Open a second terminal in the project root.

```bash
npm run dev
```

Expected output:

```text
VITE ready

Local: http://localhost:5500/
```

### Step 6 – Open the Application

Visit the following URLs in your browser.

| Service | URL |
|---------|-----|
| Frontend | [http://localhost:5500](http://localhost:5500) |
| Backend API | [http://localhost:3000](http://localhost:3000) |
| Products API | [http://localhost:3000/products](http://localhost:3000/products) |
| Categories API | [http://localhost:3000/categories](http://localhost:3000/categories) |

Keep both terminals running while using the application.

---

## API Documentation

### Base URL

```text
http://localhost:3000
```

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Retrieve all products |
| GET | `/products/{id}` | Retrieve a specific product |
| POST | `/products` | Create a new product |

### Category Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | Retrieve all categories |
| POST | `/categories` | Create a new category |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve the current session |
| POST | `/auth/logout` | Sign out the current user |

### Shopping Cart Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart` | Retrieve cart items |
| POST | `/cart` | Add a product to the cart |
| PUT | `/cart/{productId}` | Update product quantity |
| DELETE | `/cart/{productId}` | Remove a specific item |
| DELETE | `/cart` | Clear the shopping cart |

### Order Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | Retrieve order history |
| GET | `/orders/{orderId}` | Retrieve a specific order |
| POST | `/orders` | Place a new order |

---

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| `200 OK` | Request completed successfully |
| `201 Created` | Resource created successfully |
| `204 No Content` | Request completed without a response body |
| `400 Bad Request` | Invalid input or validation failure |
| `401 Unauthorized` | Authentication required or invalid credentials |
| `404 Not Found` | Requested resource does not exist |
| `429 Too Many Requests` | Rate limit exceeded |
| `500 Internal Server Error` | Unexpected server error |

### Example Error Response

```json
{
  "error": "Product not found"
}
```

---

## Authentication and Security

The application implements the following security measures:

- Password hashing using ASP.NET Core Identity's password hasher.
- HTTP-only authentication cookies.
- Eight-hour authentication session expiration.
- Rate limiting for login and registration requests.
- Input validation.
- Parameterized SQL queries.
- Restricted credentialed CORS for local storefront origins.
- Separate shopping carts and order histories for users and guests.
- Environment-based database configuration.

Database passwords should never be committed to the repository.

The application is designed for local development and academic demonstration. Product and category creation endpoints require additional authorization controls before public deployment.

---

## Available Scripts

### Frontend

| Command | Description |
|---------|-------------|
| `npm ci` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |
| `npm run dev -- --force` | Rebuild the Vite dependency cache and start development |

### Backend

| Command | Description |
|---------|-------------|
| `dotnet restore` | Restore NuGet dependencies |
| `dotnet build` | Compile the backend |
| `dotnet run --urls http://localhost:3000` | Start the backend API |

---

## Testing

The application can be tested through the browser, Postman, or other REST API testing tools.

### Manual Test Cases

| Test ID | Test Scenario | Expected Result |
|---------|---------------|-----------------|
| TC-01 | Open homepage | Homepage loads successfully |
| TC-02 | Retrieve products | Products are fetched from PostgreSQL |
| TC-03 | Search products | Matching products are displayed |
| TC-04 | Filter by category | Relevant products are displayed |
| TC-05 | Register a user | Account is created successfully |
| TC-06 | Login with valid credentials | User is authenticated |
| TC-07 | Login with invalid credentials | Error message is displayed |
| TC-08 | Add product to cart | Product appears in the cart |
| TC-09 | Update product quantity | Quantity and totals are updated |
| TC-10 | Remove a cart item | Selected item is removed |
| TC-11 | Submit checkout | Order is saved and cart is cleared |
| TC-12 | View order history | Previous orders are displayed |
| TC-13 | Request an invalid product | API returns HTTP 404 |
| TC-14 | Stop the backend | Frontend displays an error message |
| TC-15 | Logout | User session is terminated |

For detailed manual testing instructions, see [TEST_CASES.md](TEST_CASES.md).

---

## Troubleshooting

### Port 5500 Is Already in Use

Check whether the frontend is already running by opening:

```text
http://localhost:5500
```

Stop the existing development server using `Ctrl+C` before starting another instance.

### Blank White Screen

Stop the frontend development server and rebuild the Vite dependency cache.

```bash
npm run dev -- --force
```

Perform a hard refresh in the browser using `Ctrl + Shift + R`.

### Database Connection Failed

Verify that:

- PostgreSQL is running.
- The `project_db` database exists.
- The username and password are correct.
- PostgreSQL is listening on the configured port.
- The connection string is set in the same terminal used to start the backend.

### Cannot Connect to Backend

Verify that the API is running at:

```text
http://localhost:3000/products
```

### Dotnet Command Not Recognized

Install the .NET 8 SDK and restart your terminal or Visual Studio Code.

---

## Learning Outcomes

Through this lab, the following concepts were implemented:

- Frontend and backend integration using Axios.
- RESTful API communication.
- Asynchronous JavaScript programming.
- HTTP request and response handling.
- React state management.
- Database connectivity using Npgsql.
- CRUD operations.
- Authentication and session management.
- Client-side and server-side validation.
- Exception handling.
- Database transactions.
- Git branching and pull request workflows.

---

## Academic Information

| Field | Details |
|-------|---------|
| Course | Full Stack Web Development Lab |
| Lab Number | 12 |
| Project Name | Lootify |
| Lab Topic | Frontend and Backend Integration Using Axios |
| Application Type | Full-Stack E-Commerce Web Application |

---

## Author

**Moeed Raza**

- GitHub: [@MoeedRaza](https://github.com/MoeedRaza)
- Repository: [Lab-12](https://github.com/MoeedRaza/Lab-12)

---

## Disclaimer

This project was developed for academic and educational purposes. Game names, logos, and artwork belong to their respective owners.

The application demonstrates an e-commerce ordering workflow without processing real payments or delivering actual game currency.

# 🦀 Krusty Krab Restaurant Web Application

A full-stack web application inspired by the Krusty Krab restaurant from SpongeBob SquarePants! Built with Express.js, Mongoose, MongoDB, JWT authentication, and React.

![Krusty Krab](https://img.shields.io/badge/Krusty-Krab-yellow?style=for-the-badge&logo=spongebob-squarepants)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Frontend Pages](#frontend-pages)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 👨‍🍳 **Employee Management** - Full CRUD operations for restaurant employees
- 🧑 **Customer Management** - Manage customer information and orders
- 🍔 **Menu Management** - Create and manage menu items with ingredients
- 📦 **Order Tracking** - View and manage customer orders
- 🎨 **Krusty Krab Theme** - Beautiful, animated UI inspired by Bikini Bottom
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Modern Stack** - Built with React, Express, and MongoDB

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with animations

## 📁 Project Structure

```
Krusty Krab-Auth/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── models/                 # Mongoose models
│   ├── User.js
│   ├── Employee.js
│   ├── Customer.js
│   ├── MenuItem.js
│   └── Order.js
├── routes/                 # Express routes
│   ├── auth.js
│   ├── employees.js
│   ├── customers.js
│   ├── menuItems.js
│   └── orders.js
├── middlewares/            # Express middlewares
│   └── auth.js
├── server.js               # Express server entry point
├── package.json
├── .env.example
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd "Krusty Krab-Auth"
```

### Step 2: Install Backend Dependencies

```bash
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

### Step 4: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/krustykrab
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/krustykrab
```

### Step 5: Start MongoDB

**Local MongoDB:**
```bash
# Windows
mongod

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

Or use MongoDB Atlas (cloud) - no local installation needed!

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend Server:**
```bash
npm run dev
```
Server will run on `http://localhost:5000`

**Terminal 2 - Frontend Client:**
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:3000`

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
cd ..
```

**Start Production Server:**
```bash
npm start
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Employees

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/employees` | Get all employees | No |
| GET | `/api/employees/:id` | Get employee by ID | No |
| POST | `/api/employees` | Create new employee | Yes |
| PATCH | `/api/employees/:id` | Update employee | Yes |
| DELETE | `/api/employees/:id` | Delete employee | Yes |

### Customers

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/customers` | Get all customers | No |
| GET | `/api/customers/:id` | Get customer by ID | No |
| POST | `/api/customers` | Create new customer | Yes |
| PATCH | `/api/customers/:id` | Update customer | Yes |
| DELETE | `/api/customers/:id` | Delete customer | Yes |

### Menu Items

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/menuitems` | Get all menu items | No |
| GET | `/api/menuitems/:id` | Get menu item by ID | No |
| POST | `/api/menuitems` | Create new menu item | Yes |
| PATCH | `/api/menuitems/:id` | Update menu item | Yes |
| DELETE | `/api/menuitems/:id` | Delete menu item | Yes |

### Orders

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| GET | `/api/orders` | Get all orders | No |
| GET | `/api/orders/:id` | Get order by ID | No |
| POST | `/api/orders` | Create new order | Yes |
| PATCH | `/api/orders/:id` | Update order | Yes |
| DELETE | `/api/orders/:id` | Delete order | Yes |

### Authentication Header

For protected routes, include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🗄️ Database Models

### User
- `username` (String, required, unique)
- `email` (String, required, unique)
- `password` (String, required, hashed)

### Employee
- `employeeID` (Number, required, unique)
- `name` (String, required)
- `position` (String, required)
- `salary` (Number, required)

### Customer
- `customerID` (Number, required, unique)
- `name` (String, required)
- `contactInfo` (String, required)

### MenuItem
- `name` (String, required)
- `description` (String, required)
- `price` (Number, required)
- `ingredients` (Array of Strings, required)

### Order
- `orderID` (Number, required, unique)
- `customerID` (Number, required)
- `menuItemIDs` (Array of Strings, required)
- `quantity` (Array of Numbers, required)
- `date` (Date, required)

## 🎨 Frontend Pages

### Home Page (`/`)
- Welcome section with Krusty Krab branding
- About section with restaurant information
- Fun facts and statistics
- Animated hero section with bubbles

### Login Page (`/login`)
- User authentication form
- Redirects to employees page on success

### Register Page (`/register`)
- User registration form
- Password confirmation
- Redirects to employees page on success

### Employees Page (`/employees`) - Protected
- View all employees in a table
- Add, edit, and delete employees
- Modal forms for CRUD operations

### Customers Page (`/customers`) - Protected
- Tabbed interface for Customers and Orders
- Manage customer information
- View all orders

### Menu Page (`/menu`)
- Beautiful card-based menu display
- View menu items with prices and ingredients
- Add/edit/delete menu items (authenticated users only)

## 🎯 Usage Examples

### Register a New User

```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "spongebob",
  "email": "spongebob@krustykrab.com",
  "password": "secret123"
}
```

### Login

```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "spongebob@krustykrab.com",
  "password": "secret123"
}
```

### Create an Employee (Authenticated)

```bash
POST http://localhost:5000/api/employees
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "employeeID": 1,
  "name": "SpongeBob SquarePants",
  "position": "Fry Cook",
  "salary": 5000
}
```

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running locally, or
- Check your MongoDB Atlas connection string
- Verify network connectivity

### Port Already in Use

- Change `PORT` in `.env` file
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill
  ```

### CORS Errors

- Ensure backend CORS is configured correctly
- Check that frontend proxy is set in `vite.config.js`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by SpongeBob SquarePants and the Krusty Krab restaurant
- Built with love for the Bikini Bottom community 🦀

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with 🦀 at the Krusty Krab!**


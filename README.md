# ShopHub - Full-Stack E-commerce Application

A modern, feature-rich e-commerce web application built with Node.js, Express, MongoDB, and vanilla JavaScript. ShopHub provides a complete online shopping experience with user authentication, product management, shopping cart, order processing, and admin dashboard.

## Features

### User Features
- **User Authentication**: Secure registration and login with JWT tokens
- **Product Browsing**: Browse products with search and filter capabilities
- **Product Categories**: Shop by categories (Electronics, Clothing, Books, Shoes, Others)
- **Product Details**: View detailed product information with images
- **Shopping Cart**: Add/remove items, update quantities, real-time price calculation
- **Checkout Process**: Complete order with shipping address and payment method
- **Order Management**: View order history and track order status
- **Responsive Design**: Mobile-friendly interface that works on all devices

### Admin Features
- **Admin Dashboard**: Comprehensive overview with statistics
- **Product Management**: Add, edit, and delete products
- **Order Management**: View all orders and update order status
- **User Management**: View and manage user accounts
- **Real-time Statistics**: Track sales, users, and products

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing for security
- **dotenv**: Environment variable management

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with responsive design
- **Vanilla JavaScript**: No frameworks required
- **Font Awesome**: Icon library
- **Fetch API**: HTTP requests to backend

### Database
- **MongoDB**: Document-oriented database
- **Mongoose**: Object Data Modeling library

## Project Structure

```
ecommerce-store/
{
  "backend/": {
    "server.js": "Main server file",
    "config/": {
      "database.js": "Database configuration"
    },
    "models/": {
      "User.js": "User model schema",
      "Product.js": "Product model schema", 
      "Order.js": "Order model schema"
    },
    "routes/": {
      "auth.js": "Authentication routes",
      "products.js": "Product routes",
      "orders.js": "Order routes",
      "admin.js": "Admin dashboard routes"
    },
    "middleware/": {
      "auth.js": "Authentication middleware"
    },
    "package.json": "Backend dependencies",
    ".env.example": "Environment variables template"
  },
  "frontend/": {
    "index.html": "Home page",
    "login.html": "User login page",
    "register.html": "User registration page",
    "products.html": "Product listing page",
    "cart.html": "Shopping cart page",
    "orders.html": "User orders page",
    "admin.html": "Admin dashboard page",
    "css/": {
      "style.css": "Main stylesheet"
    },
    "js/": {
      "main.js": "Main JavaScript file",
      "auth.js": "Authentication functionality",
      "products.js": "Product management",
      "cart.js": "Shopping cart functionality",
      "orders.js": "Order management",
      "admin.js": "Admin dashboard functionality"
    }
  },
  "README.md": "Project documentation",
  ".gitignore": "Git ignore file"
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Products
- `GET /api/products` - Get all products (with pagination, search, filters)
- `GET /api/products/categories` - Get all product categories
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders (with pagination)
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/cancel` - Cancel order

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)
- `GET /api/admin/orders` - Get all orders (Admin only)
- `PUT /api/admin/orders/:id/status` - Update order status (Admin only)

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd ecommerce-store
```

### Step 2: Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

5. Start MongoDB server (make sure it's running on your system)

6. Start the backend server:
```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

### Step 3: Frontend Setup

1. Navigate to frontend directory (from project root):
```bash
cd frontend
```

2. The frontend uses vanilla JavaScript and doesn't require build tools

3. Serve the frontend files using a web server:
```bash
# Using Node.js http-server (install globally first)
npm install -g http-server
http-server -p 3000

# Or using Python
python -m http.server 3000

# Or using PHP
php -S localhost:3000
```

The frontend will be available at `http://localhost:3000`

### Step 4: Access the Application

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

## Usage

### For Users
1. Register a new account or login
2. Browse products by category or search
3. Add products to cart
4. Proceed to checkout
5. View order history

### For Admins
1. Login with admin credentials (create first admin user manually in database)
2. Access admin dashboard at `/admin.html`
3. Manage products, orders, and users
4. View sales statistics

## Default Admin Account

To create an admin account, you can manually insert a user in the MongoDB database:

```javascript
// In MongoDB shell
db.users.insertOne({
  name: "Admin User",
  email: "admin@shophub.com",
  password: "$2a$10$...", // Hashed password for "admin123"
  role: "admin",
  createdAt: new Date()
});
```

Or create a registration endpoint that allows setting admin role.

## Security Features

- **Password Hashing**: Using bcryptjs for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for cross-origin requests
- **Environment Variables**: Sensitive data stored in environment files

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Email notifications for orders
- Product reviews and ratings
- Wishlist functionality
- Advanced search with filters
- Multi-language support
- Product recommendations
- Discount and coupon system
- Inventory management
- Analytics dashboard
- Social media integration
- Mobile app development

## Performance Optimizations

- Database indexing for faster queries
- Image optimization and CDN integration
- Caching strategies
- API response compression
- Lazy loading for images
- Code splitting for JavaScript

## Testing

The application includes comprehensive error handling and validation. For production deployment, ensure proper testing is implemented:

- Unit tests for API endpoints
- Integration tests for user flows
- Load testing for performance
- Security testing for vulnerabilities

## Deployment

### Production Deployment

1. Set up production database
2. Configure environment variables
3. Build and optimize assets
4. Set up reverse proxy (Nginx)
5. Configure SSL certificates
6. Set up monitoring and logging
7. Implement backup strategies

### Docker Deployment

```dockerfile
# Dockerfile example
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**: Ensure MongoDB is running and accessible
2. **CORS Errors**: Check frontend and backend URLs in CORS configuration
3. **JWT Token Issues**: Verify JWT_SECRET is set correctly
4. **Port Conflicts**: Change ports if already in use
5. **File Permissions**: Ensure proper permissions for all files

### Debug Mode

Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=*
```

## Performance Metrics

The application is optimized for:
- Fast page loads (< 2 seconds)
- Efficient database queries
- Responsive user interface
- Mobile performance
- SEO optimization

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Android Chrome)

---

**Happy Shopping!** 

Built with passion by the ShopHub team.

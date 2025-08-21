# Billing and Inventory Management System

A comprehensive billing and inventory management system built with React.js frontend and Express.js backend using MySQL database. Perfect for small to medium businesses that need to manage products, customers, invoices, and inventory.

## Features

### Core Functionality
- **Product Management**: Add, edit, delete products with categories, pricing, and stock tracking
- **Inventory Management**: Real-time stock tracking with low-stock alerts
- **Customer Management**: Maintain customer database with contact information and GST details
- **Invoice Generation**: Create professional invoices with automatic calculations
- **Quotation System**: Generate quotations that can be converted to invoices
- **GST Support**: Configurable GST rates (0%, 5%, 12%, 18%, 28%) per product
- **PDF Generation**: Download/print invoices and quotations as PDF
- **Reports & Analytics**: Sales reports, GST collection reports, and dashboard analytics

### Technical Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Authentication**: Secure admin login system
- **Real-time Updates**: Live inventory tracking and stock alerts
- **Professional UI**: Clean, modern interface with intuitive navigation
- **Data Export**: Export reports and invoices in PDF format
- **Search & Filter**: Advanced search and filtering capabilities

## Technology Stack

### Frontend
- **React.js 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Hook Form** - Form management
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **Sequelize** - ORM for database operations
- **JWT** - Authentication tokens
- **Puppeteer** - PDF generation
- **bcryptjs** - Password hashing

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn package manager

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd billing-inventory-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Database Setup**
   - Create a MySQL database named `billing_system`
   - Import the schema from `database/schema.sql`
   ```bash
   mysql -u your_username -p billing_system < database/schema.sql
   ```

4. **Environment Configuration**
   - Copy `server/.env.example` to `server/.env`
   - Update the database credentials and other settings:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=billing_system
   DB_PORT=3306
   
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=7d
   
   PORT=5000
   NODE_ENV=development
   
   COMPANY_NAME=Your Company Name
   COMPANY_ADDRESS=Your Company Address
   COMPANY_PHONE=+1234567890
   COMPANY_EMAIL=info@yourcompany.com
   COMPANY_GST=22AAAAA0000A1Z5
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```
   This will start both the frontend (port 5173) and backend (port 5000) servers.

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Default login: username `admin`, password `password123`

## Shared Hosting Deployment

### Requirements
- Shared hosting with Node.js support (v16+)
- MySQL database access
- SSH access (recommended)

### Deployment Steps

1. **Prepare the build**
   ```bash
   npm run build
   ```

2. **Upload files**
   - Upload the entire project to your hosting directory
   - Ensure `node_modules` are installed on the server

3. **Database Setup**
   - Create a MySQL database through your hosting control panel
   - Import `database/schema.sql` into your database
   - Note down the database credentials

4. **Environment Configuration**
   - Create `server/.env` file with production settings:
   ```env
   DB_HOST=your_hosting_mysql_host
   DB_USER=your_hosting_mysql_user
   DB_PASSWORD=your_hosting_mysql_password
   DB_NAME=your_hosting_database_name
   DB_PORT=3306
   
   JWT_SECRET=your_production_jwt_secret
   JWT_EXPIRES_IN=7d
   
   PORT=5000
   NODE_ENV=production
   
   COMPANY_NAME=Your Company Name
   COMPANY_ADDRESS=Your Company Address
   COMPANY_PHONE=+1234567890
   COMPANY_EMAIL=info@yourcompany.com
   COMPANY_GST=22AAAAA0000A1Z5
   ```

5. **Start the application**
   ```bash
   cd server
   npm start
   ```

6. **Configure web server**
   - Set up your hosting to serve the built React app from the `dist` folder
   - Configure API proxy to forward `/api/*` requests to your Node.js server

### Hosting Recommendations
- **Hostinger** - Good Node.js support with affordable pricing
- **A2 Hosting** - Excellent performance with Node.js hosting
- **DigitalOcean** - VPS option with full control
- **Heroku** - Easy deployment with database add-ons

## Usage Guide

### Initial Setup
1. Login with default credentials (admin/password123)
2. Add product categories (CCTV, UPS, Mobile Phones, etc.)
3. Add products with pricing and stock information
4. Add customers with their details

### Creating Invoices
1. Go to Invoices → Create Invoice
2. Select customer and add products
3. System automatically calculates GST and totals
4. Save and download PDF

### Inventory Management
1. Monitor stock levels from the dashboard
2. Set minimum stock levels for alerts
3. Update stock when receiving new inventory
4. View low-stock alerts on the dashboard

### Reports
1. Access comprehensive sales reports
2. View GST collection summaries
3. Export data for accounting purposes
4. Monitor business performance metrics

## API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Product Endpoints
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Invoice Endpoints
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create new invoice
- `GET /api/invoices/:id/pdf` - Generate PDF

### Customer Endpoints
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer

## Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt for secure password storage
- **Input Validation** - Server-side validation for all inputs
- **SQL Injection Protection** - Sequelize ORM prevents SQL injection
- **Rate Limiting** - API rate limiting to prevent abuse
- **CORS Configuration** - Proper CORS setup for security

## Support

For technical support or questions:
- Check the documentation in this README
- Review the code comments for implementation details
- Ensure all environment variables are properly configured
- Verify database connection and schema setup

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Note**: This system is designed for production use and includes all necessary security measures, error handling, and scalability considerations for small to medium businesses.
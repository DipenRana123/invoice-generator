# 📝 InvoiceHub - Professional Invoice Generator

A modern, feature-rich invoice generator web application built with Next.js 15, React 19, and Tailwind CSS. Create, manage, and track invoices with an intuitive and beautiful user interface.

## ✨ Features

### 🏠 Dashboard
- **Real-time Statistics**: View total invoices, pending, paid, and overdue counts
- **Revenue Tracking**: Monitor total and monthly revenue at a glance
- **Recent Invoices**: Quick access to your latest invoices
- **Quick Actions**: Fast navigation to common tasks

### 📄 Invoice Management
- **Create Invoices**: Beautiful form with live preview
- **Template Selector**: Choose from 6 unique templates via dropdown
- **Live Preview**: Real-time preview updates as you type
- **Edit & Delete**: Full CRUD operations for invoices
- **Multiple States**: Draft, Pending, Paid, and Overdue statuses
- **Smart Filtering**: Filter by status and search by client or invoice number
- **Export to PDF**: Print or save invoices as PDF using browser print dialog (optimized for single-page A4)
- **Email Invoices**: Send invoices directly to clients (backend integration pending)

### 👥 Client Management
- **Client Database**: Store and manage all your client information
- **Client Profiles**: Track client history and total spent
- **Quick Add**: Easy-to-use modal for adding new clients
- **Search & Filter**: Find clients quickly

### 📦 Products & Stock Management
- **Product Catalog**: Manage both products and services in one place
- **Stock Management**: Real-time inventory tracking with quick adjustment buttons (+/-)
- **Low Stock Alerts**: Automatic alerts when products reach reorder level
- **Price & Cost Tracking**: Monitor pricing and cost margins
- **Multi-Category Support**: Separate handling for physical products and services
- **SKU Management**: Unique identifiers for each product/service
- **Supplier Tracking**: Keep track of product suppliers
- **Advanced Filtering**: Filter by category, stock status, and search
- **Statistics Dashboard**: View total products, low stock, out of stock, and total inventory value
- **Beautiful UI**: Built with shadcn UI components for a modern, polished experience

### 🎨 Templates & Customization
- **6 Unique Professional Templates**: 
  - **Modern** - Clean blue design with crisp lines
  - **Classic** - Traditional black and white with elegant borders
  - **Creative** - Colorful gradient design with purple/pink/orange
  - **Minimal** - Ultra-simple light design with maximum whitespace
  - **Corporate** - Professional navy blue for enterprise look
  - **Elegant** - Rose gold and sophisticated serif fonts
- **Real-time Template Switching**: Change templates on the fly with live preview
- **Template Preview**: See how templates look before using
- **Custom Branding**: Each template has unique colors, fonts, and layouts
- **One-Click Apply**: Use templates instantly from dropdown

### ⚙️ Settings
- **Company Information**: Set your business details
- **Invoice Defaults**: Configure default values for new invoices
- **Appearance**: Customize invoice look and feel
- **Notifications**: Manage email notification preferences

### 💡 Additional Features
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Interactive UI**: Smooth transitions, hover effects, and animations
- **Live Preview**: See invoice changes in real-time
- **Discount & Tax**: Automatic calculations with discount and tax support
- **Line Items**: Add unlimited items with automatic totals
- **Payment Tracking**: Mark invoices as paid and track payment dates
- **Activity Timeline**: View invoice history and events

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd invoice-generetor
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
invoice-generetor/
├── src/
│   ├── app/
│   │   ├── page.js              # Dashboard/Home page
│   │   ├── layout.js            # Root layout with navbar
│   │   ├── globals.css          # Global styles
│   │   ├── invoices/
│   │   │   └── page.js          # Invoice list page
│   │   ├── invoice/
│   │   │   ├── new/
│   │   │   │   └── page.js      # Create invoice page
│   │   │   └── [id]/
│   │   │       └── page.js      # Invoice detail page
│   │   ├── clients/
│   │   │   └── page.js          # Client management page
│   │   ├── templates/
│   │   │   └── page.js          # Invoice templates page
│   │   └── settings/
│   │       └── page.js          # Settings page
│   ├── components/
│   │   └── Navbar.js            # Navigation component
│   └── lib/
│       └── mongodb.js           # Database connection (future)
├── public/                       # Static assets
├── tailwind.config.mjs          # Tailwind CSS configuration
├── next.config.mjs              # Next.js configuration
└── package.json                 # Dependencies
```

## 🎯 Pages Overview

### Dashboard (`/`)
- Overview statistics and metrics
- Recent invoices table
- Quick action buttons
- Revenue cards

### Invoices (`/invoices`)
- Complete invoice list with filtering
- Status-based tabs (All, Paid, Pending, Overdue, Draft)
- Search functionality
- Pagination (UI ready)
- Quick actions (View, Edit, Delete)

### Create Invoice (`/invoice/new`)
- **Template Selector**: Dropdown to choose from 6 unique templates
- **Split View**: Editor + Live Preview (toggleable)
- **Real-time Preview**: See changes instantly as you type
- Company and client information forms with email and phone
- Line items table with automatic calculations
- Discount and tax support with live totals
- Due date calculator
- Notes and payment terms
- Save draft, send, and export options
- Optimized print styles for single-page A4 PDF

### Invoice Detail (`/invoice/[id]`)
- Full invoice display
- Status badges and dates
- Activity timeline
- Quick actions (Download, Send, Edit, Duplicate, Delete)
- Payment tracking

### Clients (`/clients`)
- Grid view of all clients
- Client statistics
- Add new client modal
- Search functionality
- Client cards with contact info and metrics

### Templates (`/templates`)
- Browse 6 professional templates
- Template previews
- One-click template selection
- Custom template creation (UI ready)

### Settings (`/settings`)
- Tabbed interface
- Company information
- Invoice defaults (prefix, numbering, terms)
- Appearance customization
- Notification preferences

## 🎨 Technologies Used

- **Frontend Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 3
- **Icons**: Emoji (no external dependencies)
- **Fonts**: Geist Sans & Geist Mono (plus serif fonts for Elegant template)
- **State Management**: React Hooks (useState, useRef)
- **Routing**: Next.js App Router with dynamic routes
- **Print Optimization**: CSS @page rules for perfect A4 PDF export

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## � Backend API Endpoints (Implementation Guide)

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/invoice-generator
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/invoice-generator

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32

# Email Service (SendGrid/SMTP)
EMAIL_SERVER=smtp://user:password@smtp.sendgrid.net:587
EMAIL_FROM=noreply@yourdomain.com
SENDGRID_API_KEY=your-sendgrid-api-key

# Optional: OAuth Providers
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# App Configuration
APP_URL=http://localhost:3000
```

---

### 🔐 Authentication Endpoints

#### `POST /api/auth/signup`
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Account created successfully",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-11-06T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Validation error (weak password, invalid email)
- `409` - Email already exists
- `500` - Server error

---

#### `POST /api/auth/login`
Authenticate user and create session.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
- `401` - Invalid credentials
- `404` - User not found
- `500` - Server error

---

#### `POST /api/auth/forgot-password`
Send password reset email.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset email sent successfully"
}
```

---

#### `POST /api/auth/reset-password`
Reset password with token.

**Request Body:**
```json
{
  "token": "reset_token_from_email",
  "password": "NewSecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

### 📄 Invoice Endpoints

#### `GET /api/invoices`
Retrieve all invoices for authenticated user.

**Query Parameters:**
- `status` - Filter by status: `paid`, `pending`, `overdue`, `draft`
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by invoice number or client name
- `sortBy` - Sort field: `date`, `dueDate`, `total`
- `sortOrder` - Sort order: `asc`, `desc`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "inv_001",
      "invoiceNumber": "INV-001",
      "clientId": "client_123",
      "client": {
        "id": "client_123",
        "name": "Acme Corp",
        "email": "contact@acmecorp.com"
      },
      "date": "2024-11-01",
      "dueDate": "2024-11-15",
      "paidDate": "2024-11-10",
      "status": "paid",
      "items": [
        {
          "description": "Web Design Services",
          "quantity": 1,
          "price": 2500
        }
      ],
      "subtotal": 2500,
      "taxPercent": 10,
      "tax": 250,
      "discountPercent": 0,
      "discount": 0,
      "total": 2750,
      "notes": "Thank you for your business",
      "template": "modern",
      "createdAt": "2024-11-01T00:00:00.000Z",
      "updatedAt": "2024-11-10T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 24,
    "pages": 3
  }
}
```

---

#### `GET /api/invoices/:id`
Get single invoice details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "inv_001",
    "invoiceNumber": "INV-001",
    "client": {
      "name": "Acme Corp",
      "email": "contact@acmecorp.com",
      "phone": "+1 234 567 8900",
      "address": "123 Business St, New York, NY 10001"
    },
    "company": {
      "name": "Your Company LLC",
      "email": "billing@yourcompany.com",
      "phone": "+1 234 567 8901",
      "address": "456 Enterprise Ave\nSan Francisco, CA 94102",
      "website": "https://yourcompany.com"
    },
    "date": "2024-11-01",
    "dueDate": "2024-11-15",
    "paidDate": "2024-11-10",
    "status": "paid",
    "items": [
      {
        "description": "Web Design Services",
        "quantity": 1,
        "price": 2500
      }
    ],
    "subtotal": 2500,
    "taxPercent": 10,
    "tax": 250,
    "discountPercent": 0,
    "discount": 0,
    "total": 2750,
    "notes": "Thank you for your business",
    "template": "modern"
  }
}
```

**Error Responses:**
- `404` - Invoice not found
- `403` - Unauthorized access

---

#### `POST /api/invoices`
Create a new invoice.

**Request Body:**
```json
{
  "clientId": "client_123",
  "invoiceNumber": "INV-002",
  "date": "2024-11-06",
  "dueDate": "2024-11-20",
  "status": "pending",
  "items": [
    {
      "description": "Web Development",
      "quantity": 1,
      "price": 3000
    },
    {
      "description": "SEO Optimization",
      "quantity": 1,
      "price": 500
    }
  ],
  "taxPercent": 10,
  "discountPercent": 5,
  "notes": "Payment terms: Net 30 days",
  "template": "modern"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Invoice created successfully",
  "data": {
    "id": "inv_002",
    "invoiceNumber": "INV-002",
    "subtotal": 3500,
    "tax": 350,
    "discount": 175,
    "total": 3675
  }
}
```

**Error Responses:**
- `400` - Validation error
- `409` - Invoice number already exists
- `500` - Server error

---

#### `PUT /api/invoices/:id`
Update an existing invoice.

**Request Body:** (Partial updates allowed)
```json
{
  "status": "paid",
  "paidDate": "2024-11-06",
  "notes": "Payment received via bank transfer"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Invoice updated successfully",
  "data": {
    "id": "inv_002",
    "status": "paid",
    "paidDate": "2024-11-06"
  }
}
```

---

#### `DELETE /api/invoices/:id`
Delete an invoice (soft delete recommended).

**Response (200):**
```json
{
  "success": true,
  "message": "Invoice deleted successfully"
}
```

---

#### `POST /api/invoices/:id/send`
Send invoice to client via email.

**Request Body:**
```json
{
  "to": "client@example.com",
  "cc": ["manager@example.com"],
  "subject": "Invoice INV-001 from Your Company",
  "message": "Dear Client,\n\nPlease find attached your invoice. Payment is due by November 15, 2024.\n\nBest regards,\nYour Company"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Invoice sent successfully to client@example.com"
}
```

**Error Responses:**
- `404` - Invoice not found
- `500` - Email service error

---

#### `POST /api/invoices/:id/duplicate`
Duplicate an existing invoice.

**Response (201):**
```json
{
  "success": true,
  "message": "Invoice duplicated successfully",
  "data": {
    "id": "inv_003",
    "invoiceNumber": "INV-003"
  }
}
```

---

### 👥 Client Endpoints

#### `GET /api/clients`
Get all clients for authenticated user.

**Query Parameters:**
- `status` - Filter by status: `active`, `inactive`
- `search` - Search by name, email, or phone
- `page` - Page number
- `limit` - Items per page
- `sortBy` - Sort field: `name`, `totalAmount`, `createdAt`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "client_123",
      "name": "Acme Corp",
      "email": "contact@acmecorp.com",
      "phone": "+1 234 567 8900",
      "address": "123 Business St, New York, NY 10001",
      "status": "active",
      "totalInvoices": 12,
      "totalAmount": 24500,
      "lastInvoiceDate": "2024-11-01",
      "createdAt": "2024-08-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 18,
    "pages": 1
  }
}
```

---

#### `GET /api/clients/:id`
Get single client details with invoice history.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "client_123",
    "name": "Acme Corp",
    "email": "contact@acmecorp.com",
    "phone": "+1 234 567 8900",
    "address": "123 Business St, New York, NY 10001",
    "status": "active",
    "totalInvoices": 12,
    "totalAmount": 24500,
    "paidInvoices": 10,
    "pendingInvoices": 2,
    "recentInvoices": [
      {
        "id": "inv_001",
        "invoiceNumber": "INV-001",
        "date": "2024-11-01",
        "total": 2750,
        "status": "paid"
      }
    ],
    "createdAt": "2024-08-01T00:00:00.000Z"
  }
}
```

---

#### `POST /api/clients`
Create a new client.

**Request Body:**
```json
{
  "name": "New Client Inc",
  "email": "contact@newclient.com",
  "phone": "+1 234 567 8900",
  "address": "456 New Street, City, State 12345",
  "status": "active"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Client created successfully",
  "data": {
    "id": "client_124",
    "name": "New Client Inc",
    "email": "contact@newclient.com"
  }
}
```

**Error Responses:**
- `400` - Validation error
- `409` - Email already exists
- `500` - Server error

---

#### `PUT /api/clients/:id`
Update client information.

**Request Body:** (Partial updates allowed)
```json
{
  "phone": "+1 234 567 9999",
  "address": "New address line"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Client updated successfully",
  "data": {
    "id": "client_123",
    "phone": "+1 234 567 9999"
  }
}
```

---

#### `DELETE /api/clients/:id`
Delete a client (only if no invoices exist).

**Response (200):**
```json
{
  "success": true,
  "message": "Client deleted successfully"
}
```

**Error Responses:**
- `400` - Cannot delete client with existing invoices
- `404` - Client not found

---

### 📦 Product Endpoints

#### `GET /api/products`
Get all products/services.

**Query Parameters:**
- `category` - Filter by category
- `search` - Search by name, description, or SKU
- `status` - Filter: `active`, `low-stock`, `out-of-stock`
- `page` - Page number
- `limit` - Items per page

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "prod_001",
      "sku": "WEB-001",
      "name": "Website Design",
      "description": "Custom website design service",
      "category": "Services",
      "price": 2500,
      "cost": 1000,
      "quantity": null,
      "lowStockThreshold": null,
      "supplier": null,
      "taxable": true,
      "isService": true,
      "createdAt": "2024-08-01T00:00:00.000Z"
    },
    {
      "id": "prod_002",
      "sku": "HW-001",
      "name": "Wireless Mouse",
      "description": "Ergonomic wireless mouse",
      "category": "Hardware",
      "price": 45,
      "cost": 25,
      "quantity": 15,
      "lowStockThreshold": 10,
      "supplier": "Tech Supplies Inc",
      "taxable": true,
      "isService": false,
      "createdAt": "2024-08-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 48,
    "pages": 3
  }
}
```

---

#### `POST /api/products`
Create a new product/service.

**Request Body:**
```json
{
  "sku": "WEB-002",
  "name": "E-commerce Website",
  "description": "Full e-commerce solution with payment integration",
  "category": "Services",
  "price": 5000,
  "cost": 2000,
  "quantity": 0,
  "lowStockThreshold": null,
  "supplier": null,
  "taxable": true,
  "isService": true
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "prod_003",
    "sku": "WEB-002",
    "name": "E-commerce Website"
  }
}
```

---

#### `PUT /api/products/:id`
Update product information.

**Request Body:** (Partial updates allowed)
```json
{
  "price": 5500,
  "quantity": 18
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": "prod_002",
    "price": 5500,
    "quantity": 18
  }
}
```

---

#### `DELETE /api/products/:id`
Delete a product.

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

#### `POST /api/products/:id/adjust-stock`
Adjust product stock quantity.

**Request Body:**
```json
{
  "adjustment": 5,
  "note": "Restocked from supplier"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Stock adjusted successfully",
  "data": {
    "id": "prod_002",
    "previousQuantity": 15,
    "newQuantity": 20
  }
}
```

---

### 📊 Dashboard/Statistics Endpoints

#### `GET /api/dashboard/stats`
Get comprehensive dashboard statistics.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "invoices": {
      "total": 24,
      "pending": 8,
      "paid": 14,
      "overdue": 2,
      "draft": 0
    },
    "revenue": {
      "total": 45750,
      "thisMonth": 12850,
      "lastMonth": 9400,
      "growth": 36.7
    },
    "clients": {
      "total": 18,
      "active": 15,
      "inactive": 3,
      "newThisMonth": 2
    },
    "revenueByMonth": [
      { "month": "Jun", "amount": 8500 },
      { "month": "Jul", "amount": 9400 },
      { "month": "Aug", "amount": 7800 },
      { "month": "Sep", "amount": 6950 },
      { "month": "Oct", "amount": 10250 },
      { "month": "Nov", "amount": 12850 }
    ],
    "topClients": [
      {
        "id": "client_123",
        "name": "Web Agency",
        "totalAmount": 38900,
        "invoices": 18
      },
      {
        "id": "client_124",
        "name": "Tech Startup",
        "totalAmount": 24500,
        "invoices": 12
      }
    ],
    "recentInvoices": [
      {
        "id": "inv_024",
        "invoiceNumber": "INV-024",
        "client": "Tech Startup",
        "amount": 1850,
        "status": "pending",
        "date": "2024-11-05"
      }
    ]
  }
}
```

---

### ⚙️ Settings Endpoints

#### `GET /api/settings/company`
Get company settings.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "name": "Your Company LLC",
    "email": "billing@yourcompany.com",
    "phone": "+1 234 567 8901",
    "address": "456 Enterprise Ave\nSan Francisco, CA 94102",
    "website": "https://yourcompany.com",
    "logo": "https://cdn.example.com/logo.png",
    "taxId": "12-3456789"
  }
}
```

---

#### `PUT /api/settings/company`
Update company settings.

**Request Body:**
```json
{
  "name": "Updated Company Name",
  "email": "new@company.com",
  "phone": "+1 234 567 8901",
  "address": "New address",
  "website": "https://newcompany.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Company settings updated successfully"
}
```

---

#### `GET /api/settings/invoice`
Get invoice default settings.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "defaultTemplate": "modern",
    "invoicePrefix": "INV-",
    "nextInvoiceNumber": 1025,
    "defaultDueDays": 30,
    "defaultTaxRate": 10,
    "defaultCurrency": "USD",
    "defaultNotes": "Thank you for your business. Payment is due within 30 days.",
    "termsAndConditions": "Full payment required within 30 days..."
  }
}
```

---

#### `PUT /api/settings/invoice`
Update invoice default settings.

**Request Body:**
```json
{
  "defaultTemplate": "classic",
  "defaultTaxRate": 8.5,
  "defaultDueDays": 15
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Invoice settings updated successfully"
}
```

---

#### `GET /api/settings/notifications`
Get notification preferences.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "emailNotifications": true,
    "invoiceSent": true,
    "paymentReceived": true,
    "invoiceOverdue": true,
    "lowStockAlert": true,
    "weeklyReport": false
  }
}
```

---

#### `PUT /api/settings/notifications`
Update notification preferences.

**Request Body:**
```json
{
  "weeklyReport": true,
  "lowStockAlert": false
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Notification settings updated successfully"
}
```

---

### 🎨 Template Endpoints

#### `GET /api/templates`
Get available invoice templates.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "modern",
      "name": "Modern",
      "description": "Clean blue professional design with crisp lines",
      "category": "professional",
      "preview": "/templates/modern-preview.png",
      "isDefault": true
    },
    {
      "id": "classic",
      "name": "Classic",
      "description": "Traditional black & white with elegant borders",
      "category": "traditional",
      "preview": "/templates/classic-preview.png",
      "isDefault": false
    }
  ]
}
```

---

## 🗄️ Database Schema (MongoDB/Mongoose)

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed with bcrypt),
  role: String (default: 'user', enum: ['user', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Clients Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required),
  name: String (required),
  email: String (required),
  phone: String,
  address: String,
  status: String (default: 'active', enum: ['active', 'inactive']),
  totalInvoices: Number (default: 0),
  totalAmount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Invoices Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required),
  clientId: ObjectId (ref: 'Client', required),
  invoiceNumber: String (required, unique),
  date: Date (required),
  dueDate: Date (required),
  paidDate: Date,
  status: String (
    required,
    enum: ['draft', 'pending', 'paid', 'overdue', 'cancelled'],
    default: 'pending'
  ),
  items: [
    {
      description: String (required),
      quantity: Number (required, min: 1),
      price: Number (required, min: 0)
    }
  ],
  subtotal: Number (required),
  taxPercent: Number (default: 0),
  tax: Number (default: 0),
  discountPercent: Number (default: 0),
  discount: Number (default: 0),
  total: Number (required),
  notes: String,
  template: String (default: 'modern'),
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required),
  sku: String (required, unique),
  name: String (required),
  description: String,
  category: String,
  price: Number (required, min: 0),
  cost: Number (default: 0),
  quantity: Number (null for services),
  lowStockThreshold: Number (null for services),
  supplier: String,
  taxable: Boolean (default: true),
  isService: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Settings Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required, unique),
  company: {
    name: String,
    email: String,
    phone: String,
    address: String,
    website: String,
    logo: String,
    taxId: String
  },
  invoice: {
    defaultTemplate: String (default: 'modern'),
    invoicePrefix: String (default: 'INV-'),
    nextInvoiceNumber: Number (default: 1),
    defaultDueDays: Number (default: 30),
    defaultTaxRate: Number (default: 0),
    defaultCurrency: String (default: 'USD'),
    defaultNotes: String,
    termsAndConditions: String
  },
  appearance: {
    theme: String (default: 'light'),
    primaryColor: String (default: '#2563eb')
  },
  notifications: {
    emailNotifications: Boolean (default: true),
    invoiceSent: Boolean (default: true),
    paymentReceived: Boolean (default: true),
    invoiceOverdue: Boolean (default: true),
    lowStockAlert: Boolean (default: true),
    weeklyReport: Boolean (default: false)
  },
  updatedAt: Date
}
```

---

## 🔐 Authentication Implementation

### Using NextAuth.js

1. **Install dependencies:**
```bash
npm install next-auth bcryptjs
```

2. **Create `/api/auth/[...nextauth]/route.js`:**
```javascript
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({ email: credentials.email });
        
        if (!user) {
          throw new Error('No user found');
        }
        
        const isValid = await bcrypt.compare(credentials.password, user.password);
        
        if (!isValid) {
          throw new Error('Invalid password');
        }
        
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email
        };
      }
    })
  ],
  pages: {
    signIn: '/auth/login',
    signUp: '/auth/signup',
  },
  session: {
    strategy: 'jwt'
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

3. **Protect API routes with middleware:**
```javascript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET(request) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Your API logic here
}
```

---

## 📧 Email Integration

### Using SendGrid

1. **Install SendGrid:**
```bash
npm install @sendgrid/mail
```

2. **Create email utility (`/lib/email.js`):**
```javascript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendInvoiceEmail(to, invoice, pdfBuffer) {
  const msg = {
    to,
    from: process.env.EMAIL_FROM,
    subject: `Invoice ${invoice.invoiceNumber} from Your Company`,
    html: `
      <h1>Invoice ${invoice.invoiceNumber}</h1>
      <p>Please find attached your invoice.</p>
      <p><strong>Amount Due:</strong> $${invoice.total}</p>
      <p><strong>Due Date:</strong> ${invoice.dueDate}</p>
    `,
    attachments: [
      {
        content: pdfBuffer.toString('base64'),
        filename: `invoice-${invoice.invoiceNumber}.pdf`,
        type: 'application/pdf',
        disposition: 'attachment'
      }
    ]
  };
  
  await sgMail.send(msg);
}
```

---

## 🔮 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication and authorization
- [ ] Real data persistence
- [ ] Email sending functionality
- [ ] PDF generation library integration
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Multi-currency support
- [ ] Invoice templates customization backend
- [ ] Advanced analytics and reporting
- [ ] Recurring invoices
- [ ] Client portal
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Expense tracking
- [ ] Time tracking integration

## 🎨 Customization

### Invoice Templates
Six unique templates are available in `src/components/InvoiceTemplates.js`:
- **ModernTemplate**: Blue-themed with modern aesthetics
- **ClassicTemplate**: Traditional black & white design
- **CreativeTemplate**: Colorful gradient (purple/pink/orange)
- **MinimalTemplate**: Ultra-simple light design
- **CorporateTemplate**: Navy blue professional look
- **ElegantTemplate**: Rose gold with serif fonts

To create a new template:
1. Add a new component in `InvoiceTemplates.js`
2. Import and register it in `/invoice/new/page.js`
3. Add to the templates array

### Colors
Modify `tailwind.config.mjs` to change the global color scheme, or edit individual templates in `src/components/InvoiceTemplates.js`.

### Default Company Info
Edit `src/app/settings/page.js` to change default company information that appears on new invoices.

### Print Styles
PDF export styles are optimized in each page's `<style>` tag with `@media print` queries for perfect A4 printing.

## 📝 Notes

- **Frontend Only**: This is currently a frontend-only application. All data is mock data and not persisted.
- **Print to PDF**: Use browser's print dialog (Ctrl+P / Cmd+P) to export invoices as PDF
- **Responsive**: Fully responsive design works on all screen sizes
- **No Database**: No backend or database integration yet - ready for backend implementation

## 🤝 Contributing

This is a frontend demonstration project. Backend integration and additional features can be added as needed.

## 📄 License

This project is open source and available for personal and commercial use.

## 🙋‍♂️ Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**

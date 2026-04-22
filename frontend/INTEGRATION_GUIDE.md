np# Frontend-Backend Integration Guide

## ✅ Completed Integration

### Backend Features
- ✅ Spring Boot 3.5.7 with Java 21
- ✅ JWT Authentication with Spring Security
- ✅ PostgreSQL database configuration
- ✅ All REST API endpoints implemented
- ✅ CORS configured for localhost:3000
- ✅ Password encryption with BCrypt
- ✅ Gmail SMTP configured for emails

### Frontend Features
- ✅ Next.js 15 with React 19
- ✅ Axios API client with JWT interceptors
- ✅ All service methods created
- ✅ Login page integrated with backend
- ✅ Signup page integrated with backend
- ✅ Error handling and display

## 🚀 How to Run

### Prerequisites
1. **PostgreSQL Database**
   - Running on `localhost:5432`
   - Database name: `invoice`
   - Username: `postgres`
   - Password: `Ansh@1234`
   
   Or create the database:
   ```sql
   CREATE DATABASE invoice;
   ```

2. **Java 21** - Ensure Java 21 is installed
3. **Node.js** - For the Next.js frontend

### Start Backend (Spring Boot)

1. Open a terminal in the `backend` folder:
   ```powershell
   cd d:\invoice-generetor\backend
   ```

2. Run the Spring Boot application:
   ```powershell
   .\mvnw spring-boot:run
   ```
   
   Or if Maven is installed globally:
   ```powershell
   mvn spring-boot:run
   ```

3. Backend will start on: **http://localhost:8080**

4. Verify backend is running:
   ```powershell
   curl http://localhost:8080/api/templates
   ```

### Start Frontend (Next.js)

1. Open a new terminal in the `frontend` folder:
   ```powershell
   cd d:\invoice-generetor\frontend
   ```

2. Install dependencies (if not already installed):
   ```powershell
   npm install
   ```

3. Start the development server:
   ```powershell
   npm run dev
   ```

4. Frontend will start on: **http://localhost:3000**

## 🧪 Testing the Integration

### 1. Signup Flow
1. Go to http://localhost:3000/auth/signup
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: Test1234
   - Confirm Password: Test1234
   - Check "Agree to terms"
3. Click "Create Account"
4. Should redirect to login page with success message

### 2. Login Flow
1. Go to http://localhost:3000/auth/login
2. Enter credentials:
   - Email: test@example.com
   - Password: Test1234
3. Click "Sign In"
4. Should redirect to dashboard

### 3. Expected Behavior
- ✅ JWT token stored in localStorage after login
- ✅ Axios automatically adds Bearer token to requests
- ✅ 401 errors redirect to login page
- ✅ Error messages displayed for invalid credentials

## 🔧 API Endpoints Available

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Clients
- `GET /api/clients` - Get all clients
- `GET /api/clients/{id}` - Get client by ID
- `POST /api/clients` - Create client
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client

### Invoices
- `GET /api/invoices` - Get all invoices
- `GET /api/invoices/{id}` - Get invoice by ID
- `POST /api/invoices` - Create invoice
- `PUT /api/invoices/{id}` - Update invoice
- `DELETE /api/invoices/{id}` - Delete invoice
- `POST /api/invoices/{id}/send` - Send invoice via email
- `POST /api/invoices/{id}/duplicate` - Duplicate invoice

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Settings
- `GET /api/settings/company` - Get company settings
- `PUT /api/settings/company` - Update company settings
- `GET /api/settings/invoice` - Get invoice settings
- `PUT /api/settings/invoice` - Update invoice settings

### Templates
- `GET /api/templates` - Get available invoice templates

## 🔐 JWT Authentication Flow

1. User signs up or logs in
2. Backend returns JWT token
3. Frontend stores token in `localStorage`
4. Axios interceptor adds token to all requests:
   ```
   Authorization: Bearer <token>
   ```
5. Backend validates token on each request
6. If token is invalid/expired, backend returns 401
7. Frontend interceptor catches 401 and redirects to login

## ⚠️ Common Issues

### Backend Issues

**1. Database Connection Error**
```
Error: Unable to acquire JDBC Connection
```
**Solution:** Ensure PostgreSQL is running and credentials in `application.properties` are correct.

**2. JWT Key Error**
```
WeakKeyException: The specified key byte array is 224 bits
```
**Solution:** JWT secret is already configured with 256+ bits in `application.properties`.

### Frontend Issues

**1. CORS Error**
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** CORS is already configured in backend to allow localhost:3000.

**2. Network Error**
```
Error: Network Error
```
**Solution:** Ensure backend is running on http://localhost:8080

## 📝 Next Steps

### Pending Integration Tasks

1. **Dashboard Page** - Replace mock stats with `dashboardService.getStats()`
2. **Clients Page** - Integrate `clientService` CRUD operations
3. **Invoices Page** - Integrate `invoiceService` methods
4. **Products Page** - Integrate `productService` CRUD operations
5. **Settings Page** - Integrate `settingsService` methods
6. **Email Sending** - Implement invoice PDF generation and email sending

### Example: Update Dashboard
```javascript
// In dashboard page.js
import { dashboardService } from '@/lib/services'

useEffect(() => {
  const fetchStats = async () => {
    try {
      const data = await dashboardService.getStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }
  
  fetchStats()
}, [])
```

## 🎓 For School Submission

- ✅ Backend API fully implemented
- ✅ JWT authentication working
- ✅ Database integration ready
- ✅ Email configuration (Gmail SMTP)
- ✅ Frontend-backend connected
- 🔄 Additional pages need integration (dashboard, clients, invoices)

## 📧 Contact
If you encounter any issues, check the console logs in both terminals for error details.

**Backend logs:** Terminal running `mvn spring-boot:run`  
**Frontend logs:** Terminal running `npm run dev` + Browser console (F12)

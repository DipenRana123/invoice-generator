# Troubleshooting 403 Errors

## Quick Fixes

### 1. Refresh Your Token
1. Open browser console (F12)
2. Run: `localStorage.clear()`
3. Refresh the page
4. Log in again

### 2. Check Token in Browser
```javascript
// Check if token exists
console.log('Token:', localStorage.getItem('token'));

// Check token expiration (if you can decode it)
const token = localStorage.getItem('token');
if (token) {
  const payload = JSON.parse(atob(token.split('.')[1]));
  console.log('Token expires:', new Date(payload.exp * 1000));
  console.log('Current time:', new Date());
}
```

### 3. Check Backend Logs
With the new debug logging, you should see:
- Request URI
- Authorization header status
- Token validation result
- User lookup result

## Common Causes

1. **Expired Token** - Token lasts 24 hours by default
2. **Missing Token** - Not logged in or localStorage cleared
3. **Invalid Token** - Different JWT secret between sessions
4. **User Not Found** - Email in token doesn't match database

## Testing the API Directly

Test with curl (replace TOKEN with your actual token):
```bash
# Get your token from browser console first
TOKEN="your-token-here"

# Test invoices endpoint
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/invoices

# Create invoice
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"clientId":1,"invoiceNumber":"INV-001","date":"2025-11-07","dueDate":"2025-12-07","status":"draft","items":[],"subtotal":0,"tax":0,"total":0}' http://localhost:8080/api/invoices
```

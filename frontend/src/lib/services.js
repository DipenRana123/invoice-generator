import api from './api';

// Authentication Service
export const authService = {
  // Login
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    }
    return response.data;
  },

  // Signup
  async signup(name, email, password, companyName, companyAddress, companyCity, companyState, companyZip, companyCountry, companyPhone, companyEmail, companyWebsite, companyTaxId) {
    const response = await api.post('/auth/signup', { 
      name, 
      email, 
      password,
      companyName,
      companyAddress,
      companyCity,
      companyState,
      companyZip,
      companyCountry,
      companyPhone,
      companyEmail,
      companyWebsite,
      companyTaxId
    });
    return response.data;
  },

  // Forgot Password
  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  // Reset Password
  async resetPassword(token, password) {
    const response = await api.post('/auth/reset-password', { token, password });
    return response.data;
  },

  // Logout
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (typeof window !== 'undefined') {
      window.location.href = '/auth/login';
    }
  },

  // Get current user
  getCurrentUser() {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Check if user is authenticated
  isAuthenticated() {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
  }
};

// Invoice Service
export const invoiceService = {
  // Get all invoices
  async getAll(params = {}) {
    const response = await api.get('/invoices', { params });
    return response.data;
  },

  // Get invoice by ID
  async getById(id) {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },

  // Create invoice
  async create(invoice) {
    const response = await api.post('/invoices', invoice);
    return response.data;
  },

  // Update invoice
  async update(id, invoice) {
    const response = await api.put(`/invoices/${id}`, invoice);
    return response.data;
  },

  // Delete invoice
  async delete(id) {
    const response = await api.delete(`/invoices/${id}`);
    return response.data;
  },

  // Send invoice
  async send(id, emailData) {
    const response = await api.post(`/invoices/${id}/send`, emailData);
    return response.data;
  },

  // Duplicate invoice
  async duplicate(id) {
    const response = await api.post(`/invoices/${id}/duplicate`);
    return response.data;
  }
};

// Client Service
export const clientService = {
  // Get all clients
  async getAll(params = {}) {
    const response = await api.get('/clients', { params });
    return response.data;
  },

  // Get client by ID
  async getById(id) {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  // Create client
  async create(client) {
    const response = await api.post('/clients', client);
    return response.data;
  },

  // Update client
  async update(id, client) {
    const response = await api.put(`/clients/${id}`, client);
    return response.data;
  },

  // Delete client
  async delete(id) {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  }
};

// Product Service
export const productService = {
  // Get all products
  async getAll(params = {}) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Create product
  async create(product) {
    const response = await api.post('/products', product);
    return response.data;
  },

  // Update product
  async update(id, product) {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  // Delete product
  async delete(id) {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  }
};

// Dashboard Service
export const dashboardService = {
  // Get dashboard stats
  async getStats() {
    const response = await api.get('/dashboard/stats');
    const backendData = response.data;
    
    // Map backend response to frontend format
    if (backendData.success && backendData.data) {
      const { invoices, clients, revenue, recentInvoices, topClients, monthlyRevenue } = backendData.data;
      return {
        totalInvoices: invoices.total || 0,
        pending: invoices.pending || 0,
        paid: invoices.paid || 0,
        overdue: invoices.overdue || 0,
        totalRevenue: revenue.total || 0,
        pendingRevenue: revenue.pending || 0,
        overdueRevenue: revenue.overdue || 0,
        totalClients: clients.total || 0,
        activeClients: clients.total || 0,
        recentInvoices: recentInvoices || [],
        topClients: topClients || [],
        monthlyRevenue: monthlyRevenue || []
      };
    }
    
    // Fallback if response format is unexpected
    return response.data;
  }
};

// Settings Service
export const settingsService = {
  // Get settings
  async get() {
    const response = await api.get('/settings');
    return response.data;
  },

  // Update settings
  async update(settings) {
    const response = await api.put('/settings', settings);
    return response.data;
  }
};

export const templateService = {
  async getAll() {
    const response = await api.get('/templates');
    return response.data;
  }
};

// Email Service
export const emailService = {
  // Send HTML email
  async sendEmail(to, subject, htmlBody) {
    const response = await api.post('/email/send', {
      to,
      subject,
      htmlBody
    });
    return response.data;
  }
};

// User Service
export const userService = {
  // Get current user profile
  async getProfile() {
    const response = await api.get('/user/me');
    return response.data;
  },

  // Update user profile
  async updateProfile(profileData) {
    const response = await api.put('/user/profile', profileData);
    return response.data;
  }
};

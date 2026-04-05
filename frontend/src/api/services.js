import api from './client';

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout')
};

export const productApi = {
  list: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (payload) => api.post('/admin/products', payload),
  update: (id, payload) => api.put(`/admin/products/${id}`, payload),
  remove: (id) => api.delete(`/admin/products/${id}`),
  uploadImage: (formData) =>
    api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
};

export const cartApi = {
  add: (payload) => api.post('/cart', payload),
  list: () => api.get('/cart'),
  update: (id, payload) => api.put(`/cart/${id}`, payload),
  remove: (id) => api.delete(`/cart/${id}`)
};

export const orderApi = {
  checkout: (payload) => api.post('/orders', payload),
  myOrders: () => api.get('/orders/user'),
  allOrders: () => api.get('/admin/orders'),
  updateStatus: (id, payload) => api.put(`/admin/orders/${id}/status`, payload)
};

export const reviewApi = {
  add: (payload) => api.post('/reviews', payload)
};

export const userApi = {
  profile: () => api.get('/user/profile'),
  updateProfile: (payload) => api.put('/user/profile', payload),
  listUsers: () => api.get('/admin/users'),
  updateRole: (id, payload) => api.put(`/admin/users/${id}/role`, payload),
  removeUser: (id) => api.delete(`/admin/users/${id}`)
};

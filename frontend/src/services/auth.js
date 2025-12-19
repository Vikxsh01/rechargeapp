import api from './api'

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/user/login', { email, password })
    return response.data
  },

  signup: async (userData) => {
    const response = await api.post('/user/register', userData)
    return response.data
  },

  logout: async () => {
    return Promise.resolve()
  },

  getProfile: async () => {
    return Promise.resolve({ message: 'Profile endpoint not implemented' })
  },

  updateProfile: async (userData) => {
    return Promise.resolve({ message: 'Update profile endpoint not implemented' })
  },
}


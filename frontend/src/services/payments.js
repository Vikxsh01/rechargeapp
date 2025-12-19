import api from './api'

export const paymentsService = {
  getPaymentMethods: async () => {
    const response = await api.get('/payments/methods')
    return response.data
  },

  processPayment: async (paymentData) => {
    const response = await api.post('/payments/process', paymentData)
    return response.data
  },

  verifyPayment: async (paymentId) => {
    const response = await api.get(`/payments/verify/${paymentId}`)
    return response.data
  },
}


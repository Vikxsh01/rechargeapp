import api from './api'

export const historyService = {
  getTransactions: async (filters = {}) => {
    const response = await api.get('/history/transactions', { params: filters })
    return response.data
  },

  getTransactionDetails: async (transactionId) => {
    const response = await api.get(`/history/transactions/${transactionId}`)
    return response.data
  },

  downloadReceipt: async (transactionId) => {
    const response = await api.get(`/history/receipt/${transactionId}`, {
      responseType: 'blob',
    })
    return response.data
  },
}


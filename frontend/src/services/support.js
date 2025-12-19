import api from './api'

export const supportService = {
  getFAQs: async () => {
    const response = await api.get('/support/faqs')
    return response.data
  },

  submitTicket: async (ticketData) => {
    const response = await api.post('/support/tickets', ticketData)
    return response.data
  },

  getTickets: async () => {
    const response = await api.get('/support/tickets')
    return response.data
  },
}


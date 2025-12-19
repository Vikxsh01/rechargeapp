import api from './api'

export const rechargeService = {
  detectOperator: async (number) => {
    return Promise.resolve({
      operator: { id: 'jio', name: 'Jio', logo: '/jio-logo.png' },
      circle: 'Delhi'
    })
  },

  getPlans: async () => {
    const response = await api.get('/user/plans')
    return response.data
  },

  processRecharge: async (rechargeData) => {
    const response = await api.post('/user/recharge', rechargeData)
    return response.data
  },

  getDTHInfo: async (subscriberId) => {
    return Promise.resolve({
      subscriberId,
      operator: 'Tata Sky',
      customerName: 'John Doe',
      status: 'active'
    })
  },

  getHistory: async (userId) => {
    const response = await api.get(`/user/${userId}/recharge-history`)
    return response.data
  },
}


import api from './api'

export const plansService = {
  getAllPlans: async (filters = {}) => {
    const response = await api.get('/plans')
    return response.data
  },

  getActivePlans: async () => {
    const response = await api.get('/plans/active')
    return response.data
  },

  getPlanDetails: async (planId) => {
    const response = await api.get(`/plans/${planId}`)
    return response.data
  },

  comparePlans: async (planIds) => {
    // Backend doesn't have compare endpoint, return mock data
    return Promise.resolve({
      plans: [],
      comparison: { cheapest: planIds[0], bestValue: planIds[1] }
    })
  },
}


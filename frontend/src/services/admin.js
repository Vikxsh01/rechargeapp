import api from './api'

export const adminService = {
  getAllPlans: async () => {
    const response = await api.get('/admin/plans')
    return response.data
  },

  createPlan: async (planData) => {
    const response = await api.post('/admin/plans', planData)
    return response.data
  },

  deletePlan: async (planId) => {
    const response = await api.delete(`/admin/plans/${planId}`)
    return response.data
  }
}
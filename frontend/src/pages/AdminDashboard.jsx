import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/Dialog'
import { useAuthStore } from '../stores/authStore'
import { adminService } from '../services/admin'
import { Trash2, Plus } from 'lucide-react'

export function AdminDashboard() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    planName: '',
    operator: '',
    price: '',
    validity: '',
    data: '',
    description: '',
    category: 'mobile'
  })
  const { user } = useAuthStore()

  useEffect(() => {
    loadPlans()
  }, [])

  const loadPlans = async () => {
    setLoading(true)
    try {
      const response = await adminService.getAllPlans()
      setPlans(response.plans || [])
    } catch (error) {
      setError(error.response?.data?.error?.message || 'Failed to load plans')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await adminService.createPlan(formData)
      setSuccess('Plan created successfully')
      setShowAddForm(false)
      setFormData({
        planName: '',
        operator: '',
        price: '',
        validity: '',
        data: '',
        description: '',
        category: 'mobile'
      })
      loadPlans()
    } catch (error) {
      setError(error.response?.data?.error?.message || 'Failed to create plan')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (planId, planName) => {
    if (!confirm(`Delete plan "${planName}"?`)) return

    setLoading(true)
    try {
      await adminService.deletePlan(planId)
      setSuccess('Plan deleted successfully')
      loadPlans()
    } catch (error) {
      setError(error.response?.data?.error?.message || 'Failed to delete plan')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (user?.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
        <p className="text-gray-600 mt-2">Admin access required</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 page-fade-in">
      <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-orange-100 mt-1">Manage recharge plans</p>
          </div>
          <Button 
            onClick={() => setShowAddForm(true)}
            className="bg-white/20 hover:bg-white/30 border border-white/40 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Plus size={20} className="mr-2" />
            Add Plan
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 rounded-lg bg-green-50 border border-green-200 text-sm text-green-600">
          {success}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All Plans ({plans.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-gray-300">Loading plans...</p>
          ) : plans.length === 0 ? (
            <p className="text-center py-8 text-gray-400">No plans found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left p-3 text-gray-200 font-medium">Plan Name</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Operator</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Price</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Data</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Validity</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Status</th>
                    <th className="text-left p-3 text-gray-200 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {plans.map((plan) => (
                    <tr key={plan._id} className="border-b border-gray-600 hover:bg-gray-600/30 transition-colors duration-200">
                      <td className="p-3 font-medium text-gray-100">{plan.planName}</td>
                      <td className="p-3 capitalize text-gray-100">{plan.operator}</td>
                      <td className="p-3 text-gray-100">₹{plan.price}</td>
                      <td className="p-3 text-gray-100">{plan.data}</td>
                      <td className="p-3 text-gray-100">{plan.validity}</td>
                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          plan.status === 'Active' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}>
                          {plan.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(plan._id, plan.planName)}
                          disabled={loading}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Plan Dialog */}
      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Plan</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto px-6">
            <div className="space-y-4 pb-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Plan Name</label>
                <input
                  type="text"
                  name="planName"
                  value={formData.planName}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="e.g., Jio ₹99 Plan"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Operator</label>
                <select
                  name="operator"
                  value={formData.operator}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                >
                  <option value="">Select Operator</option>
                  <option value="jio">Jio</option>
                  <option value="airtel">Airtel</option>
                  <option value="vi">Vi</option>
                  <option value="bsnl">BSNL</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="99"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Data</label>
                <input
                  type="text"
                  name="data"
                  value={formData.data}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="2GB/day"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Validity</label>
                <input
                  type="text"
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  placeholder="28 days"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-200">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 resize-none"
                  placeholder="Unlimited calls + 2GB/day data + 100 SMS/day"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
              onClick={handleSubmit}
            >
              {loading ? 'Creating...' : 'Create Plan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

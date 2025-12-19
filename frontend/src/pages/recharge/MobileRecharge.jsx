import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/Tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/Dialog'
import { useRechargeStore } from '../../stores/rechargeStore'
import { useAuthStore } from '../../stores/authStore'
import { rechargeService } from '../../services/recharge'
import { OPERATORS, CIRCLES } from '../../config/operators'
import { Smartphone, CheckCircle } from 'lucide-react'

export function MobileRecharge() {
  const [step, setStep] = useState(1)
  const [number, setNumber] = useState('')
  const [circle, setCircle] = useState('')
  const [operator, setOperator] = useState(null)
  const [plans, setPlans] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()
  const { setNumber: setStoreNumber, setOperator: setStoreOperator, setPlan: setStorePlan } = useRechargeStore()
  const { user, isAuthenticated } = useAuthStore()

  const detectOperator = async () => {
    if (number.length === 10) {
      setLoading(true)
      setError('')
      try {
        // Mock operator detection
        const detected = OPERATORS.JIO // In real app, use rechargeService.detectOperator(number)
        setOperator(detected)
        setStoreOperator(detected)
        setStoreNumber(number)
        setStep(2)
      } catch (error) {
        console.error('Failed to detect operator:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  const loadPlans = async () => {
    if (operator && circle) {
      setLoading(true)
      try {
        // Load active plans from backend so we can reference them in MongoDB
        const { plans: availablePlans } = await rechargeService.getPlans()
        setPlans(availablePlans || [])
        setStep(3)
      } catch (error) {
        console.error('Failed to load plans:', error)
        setError(error.message || 'Failed to load plans. Please try again.')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleRecharge = () => {
    setError('')
    if (!selectedPlan) return
    setStorePlan(selectedPlan)
    setShowConfirm(true)
  }

  const confirmRecharge = async () => {
    setError('')
    setSuccess('')

    if (!isAuthenticated || !user?.id) {
      setShowConfirm(false)
      setError('You must be logged in to complete a recharge.')
      navigate('/auth/login')
      return
    }

    if (!number || number.length !== 10 || !selectedPlan || !operator) {
      setError('Invalid recharge details. Please check number, operator, and plan.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        userId: user.id,
        mobileNumber: number,
        operator: selectedPlan.operator || operator.id || operator.name,
        planId: selectedPlan._id || selectedPlan.id,
      }
      
      console.log('Sending recharge payload:', payload)

      const response = await rechargeService.processRecharge(payload)

      setShowConfirm(false)
      setSuccess(response.message || 'Recharge completed successfully!')

      // After a short delay, navigate to history so user sees their recharge
      setTimeout(() => {
        navigate('/history')
      }, 800)
    } catch (error) {
      console.error('Recharge failed:', error)
      setError(error.message || 'Recharge failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">Mobile Recharge</h1>
        <p className="text-gray-300">Recharge your mobile number instantly</p>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="max-w-2xl mx-auto">
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-sm text-green-600">
                {success}
              </div>
            )}
            {/* Step 1: Enter Number */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Mobile Number
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="tel"
                      value={number}
                      onChange={(e) => setNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="Enter 10-digit mobile number"
                      className="flex-1 px-4 py-3 border border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 text-lg"
                      maxLength={10}
                    />
                    <Button onClick={detectOperator} disabled={number.length !== 10 || loading}>
                      {loading ? 'Detecting...' : 'Continue'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Circle */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 p-4 bg-orange-500/20 border border-orange-400/30 rounded-lg">
                  <Smartphone size={24} className="text-orange-400" />
                  <div>
                    <p className="font-medium text-gray-100">{number}</p>
                    <p className="text-sm text-gray-300">{operator?.name}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Select Circle
                  </label>
                  <select
                    value={circle}
                    onChange={(e) => setCircle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                  >
                    <option value="">Select Circle</option>
                    {CIRCLES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <Button onClick={loadPlans} disabled={!circle || loading} className="w-full">
                  {loading ? 'Loading Plans...' : 'View Plans'}
                </Button>
              </motion.div>
            )}

            {/* Step 3: Select Plan */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-semibold text-gray-100">Select a Plan</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plans.map((plan) => (
                    <motion.div
                      key={plan._id || plan.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedPlan(plan)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedPlan?._id === plan._id || selectedPlan?.id === plan.id
                          ? 'border-orange-400 bg-orange-500/20 shadow-lg shadow-orange-500/20'
                          : 'border-gray-600 bg-gray-700/50 hover:border-orange-400/50 hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-2xl font-bold text-gray-100">₹{plan.price}</p>
                          <p className="text-sm text-gray-300">{plan.validity}</p>
                        </div>
                        {(selectedPlan?._id === plan._id || selectedPlan?.id === plan.id) && (
                          <CheckCircle className="text-orange-400" size={24} />
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-100 mb-1">{plan.data}</p>
                      <p className="text-xs text-gray-300">{plan.description}</p>
                    </motion.div>
                  ))}
                </div>

                {selectedPlan && (
                  <Button onClick={handleRecharge} className="w-full" size="lg">
                    Proceed to Recharge ₹{selectedPlan.price}
                  </Button>
                )}
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Confirm Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Recharge</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Mobile Number</p>
              <p className="font-medium">{number}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Operator</p>
              <p className="font-medium">{operator?.name}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Plan</p>
              <p className="font-medium">₹{selectedPlan?.price} - {selectedPlan?.data}</p>
            </div>
            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-brand-primary">₹{selectedPlan?.price}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirm(false)}>
              Cancel
            </Button>
            <Button onClick={confirmRecharge} disabled={loading}>
              {loading ? 'Processing...' : 'Confirm & Pay'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}


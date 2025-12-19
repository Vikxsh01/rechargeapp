import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { CreditCard, Wallet, Smartphone, Building2 } from 'lucide-react'
import { Button } from '../components/ui/Button'

const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, available: true },
  { id: 'wallet', name: 'Wallet', icon: Wallet, available: true },
  { id: 'upi', name: 'UPI', icon: Smartphone, available: true },
  { id: 'netbanking', name: 'Net Banking', icon: Building2, available: true },
]

export function Payments() {
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleProceedToPayment = () => {
    if (!selectedMethod || loading) return
    setLoading(true)

    // Simulate a short processing delay, then go to checkout
    setTimeout(() => {
      setLoading(false)
      navigate('/payments/checkout')
    }, 400)
  }

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">Payment Methods</h1>
        <p className="text-gray-300">Choose your preferred payment method</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-100">Select Payment Method</h2>
          {paymentMethods.map((method) => {
            const Icon = method.icon
            return (
              <motion.div
                key={method.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  hover
                  className={`cursor-pointer ${
                    selectedMethod === method.id ? 'ring-2 ring-orange-400 shadow-lg shadow-orange-500/20' : ''
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    <Icon size={24} className="text-orange-400" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-100">{method.name}</p>
                    </div>
                    {selectedMethod === method.id && (
                      <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Plan Amount</span>
                  <span>₹299</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Processing Fee</span>
                  <span>₹0</span>
                </div>
                <div className="pt-4 border-t border-gray-600">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg text-gray-100">Total</span>
                    <span className="text-2xl font-bold text-orange-400">₹299</span>
                  </div>
                </div>
              </div>
              <Button
                className="w-full"
                size="lg"
                onClick={handleProceedToPayment}
                disabled={!selectedMethod || loading}
              >
                {loading ? 'Redirecting...' : 'Proceed to Payment'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


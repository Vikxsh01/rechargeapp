import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Tv } from 'lucide-react'

export function DTHRecharge() {
  const [subscriberId, setSubscriberId] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // await rechargeService.getDTHInfo(subscriberId)
      navigate('/payments/checkout')
    } catch (error) {
      console.error('Failed to fetch DTH info:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">DTH Recharge</h1>
        <p className="text-gray-300">Recharge your DTH connection</p>
      </div>

      <Card>
        <CardContent className="p-8">
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  Subscriber ID / Smart Card Number
                </label>
                <div className="relative">
                  <Tv className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={subscriberId}
                    onChange={(e) => setSubscriberId(e.target.value)}
                    placeholder="Enter subscriber ID"
                    className="w-full pl-10 pr-4 py-3 border border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Fetching Details...' : 'Continue'}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


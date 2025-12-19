import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { OPERATORS } from '../config/operators'

export function Plans() {
  const [selectedOperator, setSelectedOperator] = useState('all')
  const navigate = useNavigate()

  const mockPlans = [
    { id: 1, operator: 'jio', price: 99, validity: '28 days', data: '2GB/day', description: 'Unlimited calls + 2GB/day data' },
    { id: 2, operator: 'jio', price: 149, validity: '28 days', data: '1.5GB/day', description: 'Unlimited calls + 1.5GB/day data' },
    { id: 3, operator: 'airtel', price: 199, validity: '28 days', data: '2GB/day', description: 'Unlimited calls + 2GB/day data' },
    { id: 4, operator: 'vi', price: 299, validity: '56 days', data: '2GB/day', description: 'Unlimited calls + 2GB/day data' },
  ]

  const filteredPlans = selectedOperator === 'all'
    ? mockPlans
    : mockPlans.filter(p => p.operator === selectedOperator)

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">Browse Plans</h1>
        <p className="text-gray-300">Find the best recharge plans for your operator</p>
      </div>

      <Tabs value={selectedOperator} onValueChange={setSelectedOperator}>
        <TabsList>
          <TabsTrigger value="all">All Operators</TabsTrigger>
          {Object.values(OPERATORS).map((op) => (
            <TabsTrigger key={op.id} value={op.id}>
              {op.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedOperator}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
            {filteredPlans.map((plan) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
              >
                <Card hover className="h-full">
                  <CardContent>
                    <div className="mb-4">
                      <p className="text-3xl font-bold text-gray-100">₹{plan.price}</p>
                      <p className="text-sm text-gray-300">{plan.validity}</p>
                    </div>
                    <p className="font-semibold text-gray-100 mb-2">{plan.data}</p>
                    <p className="text-sm text-gray-300 mb-4">{plan.description}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-orange-500/30"
                      type="button"
                      onClick={() => navigate('/recharge/mobile')}
                    >
                      Select Plan
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}


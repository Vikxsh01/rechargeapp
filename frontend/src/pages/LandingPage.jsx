import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'
import { Smartphone, Zap, Shield, HeadphonesIcon } from 'lucide-react'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700">
      {/* Hero Section */}
      <div className="desktop-container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-white"
        >
          <h1 className="text-5xl font-bold mb-6">
            Fast, Secure & Reliable
            <br />
            Mobile Recharge Platform
          </h1>
          <p className="text-xl mb-8 text-orange-100">
            Recharge your mobile, DTH, and data cards instantly with the best plans
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/recharge/mobile">
              <Button size="lg" variant="secondary">
                Start Recharging
              </Button>
            </Link>
            <Link to="/plans">
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                View Plans
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="desktop-container py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: 'Instant Recharge', desc: 'Get recharged in seconds' },
            { icon: Shield, title: 'Secure Payments', desc: '100% secure transactions' },
            { icon: Smartphone, title: 'All Operators', desc: 'Support for all networks' },
            { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Always here to help' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="text-center">
                <CardContent>
                  <feature.icon className="mx-auto mb-4 text-orange-500" size={40} />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="desktop-container py-16 bg-orange-50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8">Join thousands of satisfied customers</p>
          <Link to="/auth/signup">
            <Button size="lg">Create Account</Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}


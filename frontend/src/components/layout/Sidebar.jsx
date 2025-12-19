import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  Smartphone, 
  Tv, 
  Package, 
  CreditCard, 
  History, 
  User, 
  HelpCircle,
  Menu,
  X,
  Shield
} from 'lucide-react'
import { useState } from 'react'
import { useSidebarStore } from '../../stores/sidebarStore'
import { useAuthStore } from '../../stores/authStore'

const menuItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/recharge/mobile', label: 'Mobile Recharge', icon: Smartphone },
  { path: '/recharge/dth', label: 'DTH', icon: Tv },
  { path: '/plans', label: 'Plans', icon: Package },
  { path: '/payments', label: 'Payments', icon: CreditCard },
  { path: '/history', label: 'History', icon: History },
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/support', label: 'Support', icon: HelpCircle },
]

export function Sidebar() {
  const { isCollapsed, toggle } = useSidebarStore()
  const { user } = useAuthStore()
  
  const adminItems = user?.role === 'admin' ? [
    { path: '/admin', label: 'Admin Panel', icon: Shield }
  ] : []
  
  const allMenuItems = [...menuItems, ...adminItems]

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? '80px' : '256px' }}
        className="fixed left-0 top-0 h-full bg-gradient-to-b from-orange-600 to-orange-700 shadow-2xl z-50 transition-all duration-300"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-orange-500/30">
            {!isCollapsed && (
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl font-bold text-white"
              >
                RechargeHub
              </motion.h1>
            )}
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-orange-500/30 transition-colors text-white hover:text-orange-100"
            >
              {isCollapsed ? <Menu size={20} /> : <X size={20} />}
            </button>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {allMenuItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-orange-800/60 text-white font-medium border-l-4 border-orange-300 shadow-lg'
                        : 'text-orange-100 hover:bg-orange-500/30 hover:text-white sidebar-glow'
                    }`
                  }
                >
                  <Icon size={20} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>
      </motion.aside>
      
    </>
  )
}


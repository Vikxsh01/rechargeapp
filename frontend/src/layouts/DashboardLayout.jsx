import { Outlet, Navigate } from 'react-router-dom'
import { Sidebar } from '../components/layout/Sidebar'
import { HeaderBar } from '../components/layout/HeaderBar'
import { motion } from 'framer-motion'
import { useSidebarStore } from '../stores/sidebarStore'
import { useAuthStore } from '../stores/authStore'

export function DashboardLayout() {
  const { isCollapsed } = useSidebarStore()
  const { isAuthenticated, token } = useAuthStore()
  
  // Redirect to login if not authenticated
  if (!isAuthenticated || !token) {
    return <Navigate to="/auth/login" replace />
  }
  
  return (
    <div className="flex h-screen bg-dark-pattern">
      <Sidebar />
      <div 
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{ marginLeft: isCollapsed ? '80px' : '256px' }}
      >
        <HeaderBar />
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto desktop-container py-8 page-fade-in"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}


import { Routes, Route } from 'react-router-dom'
import { DashboardLayout } from './layouts/DashboardLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { LandingPage } from './pages/LandingPage'
import { MobileRecharge } from './pages/recharge/MobileRecharge'
import { DTHRecharge } from './pages/recharge/DTHRecharge'
import { Plans } from './pages/Plans'
import { Payments } from './pages/Payments'
import { Checkout } from './pages/payments/Checkout'
import { History } from './pages/History'
import { Profile } from './pages/Profile'
import { Support } from './pages/Support'
import { Login } from './pages/auth/Login'
import { Signup } from './pages/auth/Signup'
import { NotFound } from './pages/NotFound'
import { AdminDashboard } from './pages/AdminDashboard'
import BackendTest from './components/BackendTest'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/auth/signup" element={<AuthLayout><Signup /></AuthLayout>} />
        <Route path="/*" element={<DashboardLayout />}>
          <Route path="recharge/mobile" element={<MobileRecharge />} />
          <Route path="recharge/dth" element={<DTHRecharge />} />
          <Route path="plans" element={<Plans />} />
          <Route path="payments" element={<Payments />} />
          <Route path="payments/checkout" element={<Checkout />} />
          <Route path="history" element={<History />} />
          <Route path="profile" element={<Profile />} />
          <Route path="support" element={<Support />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BackendTest />
    </>
  )
}

export default App


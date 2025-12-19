import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (userData, token) => {
        console.log('🔐 Logging in user:', userData?.email)
        console.log('🎫 Token saved:', token ? 'Yes' : 'No')
        set({ user: userData, token, isAuthenticated: true })
      },
      logout: () => {
        console.log('🔓 Logging out user')
        set({ user: null, token: null, isAuthenticated: false })
        // Clear persisted storage
        localStorage.removeItem('auth-storage')
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)


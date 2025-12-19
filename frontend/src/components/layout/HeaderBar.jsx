import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, User, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useAuthStore } from '../../stores/authStore'

export function HeaderBar() {
  const [searchQuery, setSearchQuery] = useState('')
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/auth/login')
  }

  return (
    <header className="bg-gradient-to-r from-orange-400 to-orange-600 shadow-lg sticky top-0 z-40">
      <div className="desktop-container py-4">
        <div className="flex items-center justify-between">
          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search plans, operators, or numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-white/20 bg-white/90 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4 ml-8">
            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-white/20 transition-all duration-200 text-white hover:scale-105">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
            </button>

            {/* User Menu */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-200 text-white hover:scale-105">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-sm font-medium border border-white/30">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="hidden md:block text-sm font-medium">{user?.name || 'User'}</span>
                  <ChevronDown size={16} />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className="min-w-[200px] bg-white rounded-lg shadow-lg border border-gray-200 p-2 z-50"
                  sideOffset={5}
                >
                  <DropdownMenu.Item 
                    onClick={() => navigate('/profile')}
                    className="px-4 py-2 rounded hover:bg-gray-100 cursor-pointer"
                  >
                    Profile Settings
                  </DropdownMenu.Item>
                  <DropdownMenu.Item 
                    onClick={() => navigate('/profile')}
                    className="px-4 py-2 rounded hover:bg-gray-100 cursor-pointer"
                  >
                    My Account
                  </DropdownMenu.Item>
                  <DropdownMenu.Separator className="h-px bg-gray-200 my-2" />
                  <DropdownMenu.Item
                    onClick={handleLogout}
                    className="px-4 py-2 rounded hover:bg-gray-100 cursor-pointer text-red-600"
                  >
                    Logout
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>
      </div>
    </header>
  )
}


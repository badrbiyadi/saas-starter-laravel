import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/store/authContext'
import { 
  Menu, 
  Bell, 
  Search, 
  User,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-react'
import { APP_NAME, ROUTES } from '@/constants'
import { getInitials } from '@/utils'

interface HeaderProps {
  onMenuClick: () => void
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
  }

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" />
      </button>

      {/* Logo for mobile */}
      <div className="flex lg:hidden">
        <Link to={ROUTES.DASHBOARD} className="text-lg font-semibold text-gray-900">
          {APP_NAME}
        </Link>
      </div>

      {/* Search */}
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 ml-3" />
          <input
            className="block h-full w-full border-0 bg-gray-50 py-0 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:ring-0 focus:ring-inset focus:ring-primary-500 sm:text-sm rounded-lg"
            placeholder="Search..."
            type="search"
            name="search"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-x-4 lg:gap-x-6">
        {/* Notifications */}
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" />
        </button>

        {/* Divider */}
        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-x-2 p-2 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-50 rounded-lg"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            <span className="sr-only">Open user menu</span>
            
            {/* Avatar */}
            <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm font-medium">
              {user?.avatar ? (
                <img 
                  className="h-8 w-8 rounded-full"
                  src={user.avatar}
                  alt={user.name}
                />
              ) : (
                getInitials(user?.name || '')
              )}
            </div>
            
            <span className="hidden lg:flex lg:items-center">
              <span className="ml-2 text-sm font-semibold leading-6 text-gray-900">
                {user?.name}
              </span>
              <ChevronDown className="ml-2 h-5 w-5 text-gray-400" />
            </span>
          </button>

          {/* Dropdown menu */}
          {userMenuOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setUserMenuOpen(false)}
              />
              
              {/* Menu */}
              <div className="absolute right-0 z-20 mt-2.5 w-48 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5">
                <Link
                  to={ROUTES.PROFILE}
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <User className="mr-3 h-4 w-4 text-gray-400" />
                  Profile
                </Link>
                
                <Link
                  to={ROUTES.SETTINGS}
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <Settings className="mr-3 h-4 w-4 text-gray-400" />
                  Settings
                </Link>
                
                <div className="border-t border-gray-100 my-1" />
                
                <button
                  onClick={() => {
                    setUserMenuOpen(false)
                    handleLogout()
                  }}
                  className="flex w-full items-center px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                >
                  <LogOut className="mr-3 h-4 w-4 text-red-400" />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
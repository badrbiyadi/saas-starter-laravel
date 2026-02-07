import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home,
  Users, 
  Settings, 
  BarChart3,
  CreditCard,
  HelpCircle,
  X
} from 'lucide-react'
import { APP_NAME, ROUTES } from '@/constants'
import { cn } from '@/utils'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface NavigationItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

const navigation: NavigationItem[] = [
  { name: 'Dashboard', href: '/app/dashboard', icon: Home },
  { name: 'Analytics', href: '/app/analytics', icon: BarChart3 },
  { name: 'Users', href: '/app/users', icon: Users },
  { name: 'Billing', href: '/app/billing', icon: CreditCard },
  { name: 'Settings', href: '/app/settings', icon: Settings },
  { name: 'Support', href: '/app/support', icon: HelpCircle },
]

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation()

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-gray-900/80" onClick={onClose} />
          <div className="fixed inset-y-0 left-0 z-50 w-72 bg-white px-6 pb-4">
            <SidebarContent onClose={onClose} currentPath={location.pathname} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
          <SidebarContent currentPath={location.pathname} />
        </div>
      </div>
    </>
  )
}

interface SidebarContentProps {
  currentPath: string
  onClose?: () => void
}

const SidebarContent: React.FC<SidebarContentProps> = ({ currentPath, onClose }) => {
  return (
    <>
      {/* Logo and close button */}
      <div className="flex h-16 shrink-0 items-center justify-between">
        <Link to={ROUTES.DASHBOARD} className="text-xl font-bold text-gray-900">
          {APP_NAME}
        </Link>
        
        {onClose && (
          <button
            type="button"
            className="-m-2.5 p-2.5 lg:hidden"
            onClick={onClose}
          >
            <span className="sr-only">Close sidebar</span>
            <X className="h-6 w-6 text-gray-400" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => {
                const isActive = currentPath === item.href
                
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors',
                        isActive
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'h-6 w-6 shrink-0 transition-colors',
                          isActive
                            ? 'text-primary-600'
                            : 'text-gray-400 group-hover:text-primary-600'
                        )}
                      />
                      {item.name}
                      {item.badge && (
                        <span className="ml-auto inline-block py-0.5 px-2 text-xs rounded-full bg-gray-50 text-gray-600 group-hover:bg-gray-200">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </li>
        </ul>
      </nav>
      
      {/* Bottom section */}
      <div className="mt-auto pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p>© 2026 {APP_NAME}</p>
          <p>Version 1.0.0</p>
        </div>
      </div>
    </>
  )
}
import React from 'react'
import { Outlet } from 'react-router-dom'
import { APP_NAME } from '@/constants'

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-8 lg:py-12 bg-primary-600">
        <div className="mx-auto max-w-md">
          <div className="text-white">
            <h1 className="text-3xl font-bold mb-4">{APP_NAME}</h1>
            <p className="text-lg text-primary-100 mb-8">
              Build amazing SaaS products with our powerful starter kit.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="flex-shrink-0 w-5 h-5 bg-primary-400 rounded-full mr-3" />
                <span className="text-primary-100">
                  Built with React & Laravel
                </span>
              </div>
              <div className="flex items-center">
                <div className="flex-shrink-0 w-5 h-5 bg-primary-400 rounded-full mr-3" />
                <span className="text-primary-100">
                  Authentication & User Management
                </span>
              </div>
              <div className="flex items-center">
                <div className="flex-shrink-0 w-5 h-5 bg-primary-400 rounded-full mr-3" />
                <span className="text-primary-100">
                  Responsive & Modern Design
                </span>
              </div>
              <div className="flex items-center">
                <div className="flex-shrink-0 w-5 h-5 bg-primary-400 rounded-full mr-3" />
                <span className="text-primary-100">
                  Ready for Production
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-8">
        <div className="mx-auto w-full max-w-sm">
          {/* Logo for mobile */}
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-2xl font-bold text-gray-900">{APP_NAME}</h1>
          </div>
          
          <Outlet />
        </div>
      </div>
    </div>
  )
}
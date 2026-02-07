import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/store/authContext'
import { Loading } from '@/components/ui'
import { ROUTES } from '@/constants'

interface PublicRouteProps {
  children: React.ReactNode
  redirectTo?: string
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ 
  children, 
  redirectTo = ROUTES.DASHBOARD 
}) => {
  const { isAuthenticated, isLoading } = useAuth()

  // Show loading while checking authentication
  if (isLoading) {
    return <Loading text="Loading..." className="min-h-screen" />
  }

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}
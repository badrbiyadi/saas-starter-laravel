import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { PublicRoute } from '@/components/common/PublicRoute'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import ErrorPage from '@/components/common/ErrorPage'
import NotFound from '@/components/common/NotFound'

// Lazy load pages for better performance
const Home = lazy(() => import('@/features/auth/pages/Home'))
const Login = lazy(() => import('@/features/auth/pages/Login'))
const Register = lazy(() => import('@/features/auth/pages/Register'))
const ForgotPassword = lazy(() => import('@/features/auth/pages/ForgotPassword'))
const ResetPassword = lazy(() => import('@/features/auth/pages/ResetPassword'))
const Dashboard = lazy(() => import('@/features/dashboard/pages/Dashboard'))
const Profile = lazy(() => import('@/features/profile/pages/Profile'))
const Settings = lazy(() => import('@/features/settings/pages/Settings'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/auth',
    element: (
      <PublicRoute>
        <AuthLayout />
      </PublicRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: 'reset-password',
        element: <ResetPassword />,
      },
    ],
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
      {
        index: true,
        element: <Dashboard />, // Default to dashboard
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])

// Legacy route redirects for better UX  
export const legacyRoutes = {
  '/dashboard': '/app/dashboard',
  '/profile': '/app/profile',
  '/settings': '/app/settings',
  '/login': '/auth/login',
  '/register': '/auth/register',
}

import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'
import { Button, Card, CardContent, CardHeader } from '@/components/ui'
import { AlertCircle, Home, RefreshCw } from 'lucide-react'
import { ROUTES } from '@/constants'

export const ErrorPage: React.FC = () => {
  const error = useRouteError() as Error
  const navigate = useNavigate()

  const handleReload = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-500">
            An unexpected error has occurred. We apologize for the inconvenience.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {import.meta.env.DEV && error && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3">
              <h4 className="text-sm font-medium text-red-800 mb-2">
                Error Details (Development)
              </h4>
              <pre className="text-xs text-red-700 whitespace-pre-wrap overflow-auto max-h-32">
                {error.toString()}
              </pre>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={handleReload}
              variant="outline"
              className="flex-1"
              leftIcon={<RefreshCw className="h-4 w-4" />}
            >
              Try Again
            </Button>
            
            <Button 
              onClick={() => navigate(ROUTES.HOME)}
              className="flex-1"
              leftIcon={<Home className="h-4 w-4" />}
            >
              Go Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ErrorPage
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CardContent, CardHeader } from '@/components/ui'
import { Home, ArrowLeft } from 'lucide-react'
import { ROUTES } from '@/constants'

export const NotFound: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-4">
            <h1 className="text-6xl font-bold text-gray-400">404</h1>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Page not found
          </h2>
          <p className="text-gray-500">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={() => navigate(-1)}
              variant="outline"
              className="flex-1"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Go Back
            </Button>
            
            <Button 
              onClick={() => navigate(ROUTES.HOME)}
              className="flex-1"
              leftIcon={<Home className="h-4 w-4" />}
            >
              Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default NotFound
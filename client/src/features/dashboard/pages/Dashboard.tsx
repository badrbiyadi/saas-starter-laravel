import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui'

const Dashboard: React.FC = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your account.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader title="Total Users" />
          <CardContent>
            <div className="text-3xl font-bold text-primary-600">1,234</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Revenue" />
          <CardContent>
            <div className="text-3xl font-bold text-green-600">$12,345</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Growth" />
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">+12%</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
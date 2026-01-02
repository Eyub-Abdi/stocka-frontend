import { useAuth } from '../hooks/useAuth'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import RecentOrders from '../components/RecentOrders'
import FastMovingItems from '../components/FastMovingItems'

const Dashboard = () => {
  const { user } = useAuth()
  const displayName = user?.first_name?.trim() || user?.username?.trim() || 'User'

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header with background */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <Header title={`Welcome back, ${displayName}!`} description="Here's what's happening with your business today" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Today's Orders"
            value={0}
            description="No orders yet"
            iconBgColor="bg-blue-50"
            iconColor="text-blue-500"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
          />

          <StatCard
            title="Pending Orders"
            value={0}
            description="All caught up"
            iconBgColor="bg-orange-50"
            iconColor="text-orange-500"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />

          <StatCard
            title="Total Products"
            value={0}
            description="Add your first product"
            iconBgColor="bg-green-50"
            iconColor="text-green-500"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
          />

          <StatCard
            title="Completed Orders"
            value={0}
            description="No completed orders"
            iconBgColor="bg-green-50"
            iconColor="text-green-500"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>

        <RecentOrders />

        <FastMovingItems />
      </div>
    </DashboardLayout>
  )
}

export default Dashboard

import { useAuth } from '../hooks/useAuth'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Sample data for the chart
const chartData = [
  { date: '11/09', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/10', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/11', profileViews: 1, videoPlays: 2, bookingStarts: 1, newBookings: 0 },
  { date: '11/12', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/13', profileViews: 2, videoPlays: 2, bookingStarts: 0, newBookings: 1 },
  { date: '11/14', profileViews: 1, videoPlays: 2, bookingStarts: 0, newBookings: 0 },
  { date: '11/15', profileViews: 2, videoPlays: 2, bookingStarts: 1, newBookings: 0 },
  { date: '11/16', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/17', profileViews: 2, videoPlays: 2, bookingStarts: 0, newBookings: 0 },
  { date: '11/18', profileViews: 1, videoPlays: 1, bookingStarts: 0, newBookings: 0 },
  { date: '11/19', profileViews: 2, videoPlays: 2, bookingStarts: 1, newBookings: 0 },
  { date: '11/20', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/21', profileViews: 1, videoPlays: 2, bookingStarts: 0, newBookings: 0 },
  { date: '11/22', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/23', profileViews: 2, videoPlays: 1, bookingStarts: 0, newBookings: 0 },
  { date: '11/24', profileViews: 1, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/25', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/26', profileViews: 3, videoPlays: 1, bookingStarts: 1, newBookings: 0 },
  { date: '11/27', profileViews: 1, videoPlays: 2, bookingStarts: 0, newBookings: 0 },
  { date: '11/28', profileViews: 2, videoPlays: 2, bookingStarts: 1, newBookings: 0 },
  { date: '11/29', profileViews: 0, videoPlays: 0, bookingStarts: 0, newBookings: 0 },
  { date: '11/30', profileViews: 1, videoPlays: 1, bookingStarts: 0, newBookings: 0 },
  { date: '12/01', profileViews: 2, videoPlays: 2, bookingStarts: 1, newBookings: 1 },
  { date: '12/16', profileViews: 1, videoPlays: 2, bookingStarts: 0, newBookings: 0 }
]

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
          {/* Today's Orders */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Today&apos;s Orders</h3>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">0</p>
            <p className="text-sm text-gray-500">No orders yet</p>
          </div>

          {/* Pending Orders */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Pending Orders</h3>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">0</p>
            <p className="text-sm text-gray-500">All caught up</p>
          </div>

          {/* Total Products */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Total Products</h3>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-secondary-900 mb-1">0</p>
            <p className="text-sm text-secondary-500">Add your first product</p>
          </div>

          {/* Completed Orders */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">Completed Orders</h3>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">0</p>
            <p className="text-sm text-gray-500">No completed orders</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="border-b border-gray-200 pb-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            <p className="text-gray-600 mb-2">No recent activity</p>
            <p className="text-sm text-gray-500">Your recent orders and updates will appear here</p>
          </div>
        </div>

        {/* Fast Moving Items */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Fast Moving Items</h3>
              <p className="text-sm text-gray-500 mt-1">Updated daily at UTC+0 4am</p>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">0</span>
                <span className="flex items-center text-sm text-green-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-600">Items Sold</p>
            </div>

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">0</span>
                <span className="flex items-center text-sm text-green-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-600">Orders Completed</p>
            </div>

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">0</span>
                <span className="flex items-center text-sm text-green-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-600">Low Stock Alerts</p>
            </div>

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">0</span>
                <span className="flex items-center text-sm text-green-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-600">New Orders</p>
            </div>
          </div>

          {/* Chart Area */}
          <div className="relative h-80 border border-gray-200 rounded-lg p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '12px' }}
                  iconType="line"
                />
                <Line 
                  type="monotone" 
                  dataKey="profileViews" 
                  stroke="#fbbf24" 
                  strokeWidth={2}
                  name="Profile Views"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="videoPlays" 
                  stroke="#f97316" 
                  strokeWidth={2}
                  name="Video Plays"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="bookingStarts" 
                  stroke="#fecaca" 
                  strokeWidth={2}
                  name="Booking Starts"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="newBookings" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name="New Bookings"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard

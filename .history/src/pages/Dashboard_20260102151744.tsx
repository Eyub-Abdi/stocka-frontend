import { useAuth } from '../hooks/useAuth'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Sample data for the chart
const chartData = [
  { date: '11/09', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/10', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/11', profileViews: 1.5, videoPlays: 2, bookingStarts: 0.8 },
  { date: '11/12', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/13', profileViews: 2.2, videoPlays: 2.3, bookingStarts: 1 },
  { date: '11/14', profileViews: 1.8, videoPlays: 2.1, bookingStarts: 0 },
  { date: '11/15', profileViews: 2, videoPlays: 2, bookingStarts: 0.9 },
  { date: '11/16', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/17', profileViews: 2.1, videoPlays: 2.2, bookingStarts: 0 },
  { date: '11/18', profileViews: 0.8, videoPlays: 1, bookingStarts: 0 },
  { date: '11/19', profileViews: 2, videoPlays: 2, bookingStarts: 0.7 },
  { date: '11/20', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/21', profileViews: 1.9, videoPlays: 2.1, bookingStarts: 0 },
  { date: '11/22', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/23', profileViews: 2, videoPlays: 1.8, bookingStarts: 0 },
  { date: '11/24', profileViews: 0.9, videoPlays: 0, bookingStarts: 0 },
  { date: '11/25', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/26', profileViews: 2.8, videoPlays: 1.2, bookingStarts: 1.1 },
  { date: '11/27', profileViews: 1.2, videoPlays: 2, bookingStarts: 0 },
  { date: '11/28', profileViews: 2.1, videoPlays: 2.2, bookingStarts: 0.8 },
  { date: '11/29', profileViews: 0, videoPlays: 0, bookingStarts: 0 },
  { date: '11/30', profileViews: 1, videoPlays: 1.1, bookingStarts: 0 },
  { date: '12/01', profileViews: 2, videoPlays: 2, bookingStarts: 0.9 },
  { date: '12/02', profileViews: 3, videoPlays: 2.5, bookingStarts: 1.2 },
  { date: '12/16', profileViews: 2, videoPlays: 1.8, bookingStarts: 0.9 }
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
          <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
              <span className="text-sm text-gray-500">• 0</span>
            </div>
          </div>

          {/* Order List */}
          <div className="space-y-4">
            {/* Sample Order Items - Replace with actual data */}
            {[
              {
                id: 'ORD-4205457368',
                customer: 'John Doe',
                product: 'Premium Widget Set',
                quantity: '5 units',
                time: 'Your order will arrive in',
                countdown: '2h 15m 30s',
                avatar: 'J',
                color: 'bg-yellow-500'
              },
              {
                id: 'ORD-7903418668',
                customer: 'Sarah Smith',
                product: 'Deluxe Package Bundle',
                quantity: '3 units',
                time: '14:30',
                date: 'Thu, Jan 2',
                avatar: 'S',
                color: 'bg-green-500'
              },
              {
                id: 'ORD-4336425958',
                customer: 'Mike Johnson',
                product: 'Standard Supply Kit',
                quantity: '10 units',
                time: '09:15',
                date: 'Wed, Jan 1',
                avatar: 'M',
                color: 'bg-cyan-500'
              }
            ].map((order, index) => (
              <div key={index} className="relative pl-4 border-l-4 border-cyan-500 hover:bg-gray-50 transition-colors rounded-r-lg p-4">
                <div className="flex items-center justify-between gap-4">
                  {/* Left: Avatar and Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-14 h-14 ${order.color} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                      {order.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{order.customer}</h4>
                      <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                    </div>
                  </div>

                  {/* Middle: Product Details */}
                  <div className="flex-1 text-center">
                    <p className="font-medium text-gray-900">{order.product}</p>
                    <p className="text-sm text-gray-500">{order.quantity}</p>
                  </div>

                  {/* Right: Time */}
                  <div className="text-right">
                    {order.countdown ? (
                      <>
                        <p className="text-sm text-gray-600">{order.time}</p>
                        <p className="text-xl font-bold text-cyan-500">{order.countdown}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-2xl font-bold text-gray-900">{order.time}</p>
                        <p className="text-sm text-gray-500">• {order.date}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show More Button */}
          <div className="mt-6 text-center">
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Show more
            </button>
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
          <div className="relative h-80 border border-gray-200 rounded-lg p-4 bg-white">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorProfileViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorVideoPlays" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorBookingStarts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fca5a5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#fca5a5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} axisLine={false} tickLine={false} domain={[0, 3]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="profileViews" stroke="#fbbf24" strokeWidth={2.5} fill="url(#colorProfileViews)" name="Profile Views" />
                <Area type="monotone" dataKey="videoPlays" stroke="#f97316" strokeWidth={2.5} fill="url(#colorVideoPlays)" name="Video Plays" />
                <Area type="monotone" dataKey="bookingStarts" stroke="#fca5a5" strokeWidth={2.5} fill="url(#colorBookingStarts)" name="Booking Starts" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard

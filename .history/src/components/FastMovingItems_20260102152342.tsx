import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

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

const FastMovingItems = () => {
  return (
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
  )
}

export default FastMovingItems

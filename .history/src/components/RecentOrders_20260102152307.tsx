interface Order {
  id: string
  customer: string
  product: string
  quantity: string
  price: string
  date: string
  avatar: string
  color: string
}

const sampleOrders: Order[] = [
  {
    id: 'ORD-4205457368',
    customer: 'John Doe',
    product: 'Premium Widget Set',
    quantity: '5 units',
    price: '850,000',
    date: 'Thu, Jan 2',
    avatar: 'J',
    color: 'bg-yellow-500'
  },
  {
    id: 'ORD-7903418668',
    customer: 'Sarah Smith',
    product: 'Deluxe Package Bundle',
    quantity: '3 units',
    price: '1,250,000',
    date: 'Thu, Jan 2',
    avatar: 'S',
    color: 'bg-green-500'
  },
  {
    id: 'ORD-4336425958',
    customer: 'Mike Johnson',
    product: 'Standard Supply Kit',
    quantity: '10 units',
    price: '560,000',
    date: 'Wed, Jan 1',
    avatar: 'M',
    color: 'bg-cyan-500'
  }
]

const RecentOrders = () => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
          <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
          <span className="text-sm text-gray-500">• {sampleOrders.length}</span>
        </div>
      </div>

      {/* Order List */}
      <div className="space-y-4">
        {sampleOrders.map((order, index) => (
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

              {/* Right: Price and Time */}
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">TZS {order.price}</p>
                <p className="text-sm text-gray-500">• {order.date}</p>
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
  )
}

export default RecentOrders

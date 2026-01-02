import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'

// Mock order data
const mockOrders = [
  {
    id: 'ORD-2025-001',
    customer: {
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@example.com',
      phone: '+252 61 234 5678'
    },
    items: [
      { name: 'Premium Cooking Oil 5L', quantity: 10, price: '1100.00', unit: 'liters' },
      { name: 'Basmati Rice 25kg', quantity: 5, price: '2500.00', unit: 'kg' }
    ],
    total: '23500.00',
    status: 'pending',
    payment_status: 'pending',
    created_at: '2025-12-29T10:30:00Z',
    delivery_address: 'Bakara Market, Mogadishu',
    notes: 'Please deliver before 3 PM'
  },
  {
    id: 'ORD-2025-002',
    customer: {
      name: 'Fatima Ali',
      email: 'fatima.ali@example.com',
      phone: '+252 61 345 6789'
    },
    items: [
      { name: 'Sugar 50kg', quantity: 20, price: '3000.00', unit: 'kg' },
      { name: 'Flour 25kg', quantity: 15, price: '1800.00', unit: 'kg' }
    ],
    total: '87000.00',
    status: 'confirmed',
    payment_status: 'paid',
    created_at: '2025-12-28T14:20:00Z',
    delivery_address: 'Hamar Weyne, Mogadishu'
  },
  {
    id: 'ORD-2025-003',
    customer: {
      name: 'Mohamed Yusuf',
      email: 'mohamed.y@example.com',
      phone: '+252 61 456 7890'
    },
    items: [
      { name: 'Tomato Paste 800g', quantity: 50, price: '150.00', unit: 'grams' },
      { name: 'Pasta 500g', quantity: 30, price: '200.00', unit: 'grams' }
    ],
    total: '13500.00',
    status: 'shipped',
    payment_status: 'paid',
    created_at: '2025-12-27T09:15:00Z',
    delivery_address: 'Hodan District, Mogadishu'
  },
  {
    id: 'ORD-2025-004',
    customer: {
      name: 'Amina Ibrahim',
      email: 'amina.ibrahim@example.com',
      phone: '+252 61 567 8901'
    },
    items: [{ name: 'Premium Cooking Oil 5L', quantity: 8, price: '1100.00', unit: 'liters' }],
    total: '8800.00',
    status: 'delivered',
    payment_status: 'paid',
    created_at: '2025-12-26T11:45:00Z',
    delivery_address: 'Waberi, Mogadishu'
  },
  {
    id: 'ORD-2025-005',
    customer: {
      name: 'Omar Abdi',
      email: 'omar.abdi@example.com',
      phone: '+252 61 678 9012'
    },
    items: [{ name: 'Chicken Halal 1kg', quantity: 25, price: '450.00', unit: 'kg' }],
    total: '11250.00',
    status: 'cancelled',
    payment_status: 'refunded',
    created_at: '2025-12-25T16:30:00Z',
    delivery_address: 'Karaan, Mogadishu',
    notes: 'Customer requested cancellation'
  }
]

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const navigate = useNavigate()
  const location = useLocation()

  // Restore previous status when returning from order details
  useEffect(() => {
    if (location.state?.selectedStatus) {
      setSelectedStatus(location.state.selectedStatus)
    }
  }, [location.state])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  const getAvatarColor = (index: number) => {
    const colors = ['bg-yellow-500', 'bg-green-500', 'bg-cyan-500', 'bg-blue-500', 'bg-purple-500']
    return colors[index % colors.length]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'shipped':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-secondary-100 text-secondary-800 border-secondary-200'
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'refunded':
        return 'bg-gray-100 text-gray-700'
      default:
        return 'bg-secondary-100 text-secondary-700'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const formatPrice = (price: string | number) => {
    const amount = typeof price === 'string' ? parseFloat(price) : price
    return new Intl.NumberFormat('en-US').format(Math.round(amount))
  }

  const filteredOrders = selectedStatus === 'all' ? mockOrders : mockOrders.filter(order => order.status === selectedStatus)

  const statusCounts = {
    all: mockOrders.length,
    pending: mockOrders.filter(o => o.status === 'pending').length,
    confirmed: mockOrders.filter(o => o.status === 'confirmed').length,
    shipped: mockOrders.filter(o => o.status === 'shipped').length,
    delivered: mockOrders.filter(o => o.status === 'delivered').length,
    cancelled: mockOrders.filter(o => o.status === 'cancelled').length
  }

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title="Orders" description="View and manage customer orders" />

        {/* Status Filter Tabs */}
        <div className="mb-6 bg-white rounded-lg shadow-sm border border-secondary-200 p-1 flex flex-wrap gap-1">
          {[
            { key: 'all', label: 'All Orders' },
            { key: 'pending', label: 'Pending' },
            { key: 'confirmed', label: 'Confirmed' },
            { key: 'shipped', label: 'Shipped' },
            { key: 'delivered', label: 'Delivered' },
            { key: 'cancelled', label: 'Cancelled' }
          ].map(({ key, label }) => (
            <button key={key} onClick={() => setSelectedStatus(key)} className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-0 active:scale-95 ${selectedStatus === key ? 'text-white' : 'text-secondary-600 hover:bg-secondary-50'}`}>
              {selectedStatus === key && <motion.span layoutId="activeTab" className="absolute inset-0 bg-primary-500 rounded-md shadow-sm" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />}
              <span className="relative z-10 flex items-center">
                {label}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs transition-colors duration-200 ${selectedStatus === key ? 'bg-white/20' : 'bg-secondary-100'}`}>{statusCounts[key as keyof typeof statusCounts]}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="card text-center py-12">
              <svg className="w-16 h-16 text-secondary-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-secondary-600">No {selectedStatus !== 'all' ? selectedStatus : ''} orders found</p>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <div key={order.id} onClick={() => navigate(`/orders/${order.id}`, { state: { previousStatus: selectedStatus } })} className="relative pl-4 border-l-4 border-cyan-500 hover:bg-gray-50 transition-colors rounded-r-lg p-4 cursor-pointer bg-white shadow-md">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Left: Avatar and Info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className={`w-12 h-12 md:w-14 md:h-14 ${getAvatarColor(index)} rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl flex-shrink-0`}>{getInitials(order.customer.name)}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">{order.customer.name}</h4>
                      <p className="text-xs md:text-sm text-gray-500 truncate">Order ID: {order.id}</p>
                    </div>
                  </div>

                  {/* Middle: Product Details */}
                  <div className="flex-1 md:text-center pl-16 md:pl-0">
                    <p className="font-medium text-gray-900">
                      {order.items[0].name}
                      {order.items.length > 1 && ` +${order.items.length - 1} more`}
                    </p>
                    <p className="text-sm text-gray-500">{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</p>
                  </div>

                  {/* Right: Price and Date */}
                  <div className="md:text-right pl-16 md:pl-0">
                    <p className="text-xl md:text-2xl font-bold text-green-600">TZS {formatPrice(order.total)}</p>
                    <p className="text-sm text-gray-500">• {formatDate(order.created_at)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Orders

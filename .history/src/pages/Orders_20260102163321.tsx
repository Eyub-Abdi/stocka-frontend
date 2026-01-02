import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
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
            filteredOrders.map(order => (
              <div key={order.id} className="card hover:shadow-lg transition-shadow">
                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b border-secondary-100">
                  <div className="flex items-start gap-4 mb-3 md:mb-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                      {order.customer.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900">{order.customer.name}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-secondary-600 mt-1">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          {order.customer.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          {order.customer.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>{order.status.toUpperCase()}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(order.payment_status)}`}>{order.payment_status.toUpperCase()}</span>
                  </div>
                </div>

                {/* Order Details */}
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-secondary-500 mb-2 font-medium">ORDER ITEMS</p>
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start text-sm">
                          <div className="flex-1">
                            <p className="font-medium text-secondary-900">{item.name}</p>
                            <p className="text-secondary-600 text-xs">
                              {item.quantity} × TZS {formatPrice(item.price)} / {item.unit}
                            </p>
                          </div>
                          <p className="font-semibold text-secondary-900">TZS {formatPrice(parseFloat(item.price) * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-secondary-500 mb-2 font-medium">DELIVERY INFO</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <svg className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-secondary-700">{order.delivery_address}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <svg className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-secondary-600 text-xs">{formatDate(order.created_at)}</span>
                      </div>
                      {order.notes && (
                        <div className="flex items-start gap-2 bg-yellow-50 border border-yellow-200 rounded p-2 mt-2">
                          <svg className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                          </svg>
                          <span className="text-yellow-800 text-xs">{order.notes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Order Footer */}
                <div className="flex flex-col md:flex-row md:items-center justify-between pt-4 border-t border-secondary-100 gap-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-secondary-600">Order ID:</span>
                    <span className="font-mono text-sm font-semibold text-secondary-900">{order.id}</span>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4">
                    <div className="text-right">
                      <p className="text-xs text-secondary-500">Total Amount</p>
                      <p className="text-2xl font-bold text-primary-600">TZS {formatPrice(order.total)}</p>
                    </div>

                    <div className="flex gap-2">
                      <button className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors focus:outline-none" title="View Details">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-2 text-secondary-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none" title="Edit Order">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-2 text-secondary-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors focus:outline-none" title="Print Invoice">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                      </button>
                    </div>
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

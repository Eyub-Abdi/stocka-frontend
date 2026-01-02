import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default marker icon issue with Leaflet in React
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
})

// Mock order data (same as Orders page)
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
    delivery_coordinates: { lat: 2.0469, lng: 45.3182 },
    delivery_fee: 5000,
    distance: 3.2,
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
    delivery_address: 'Hamar Weyne, Mogadishu',
    delivery_coordinates: { lat: 2.0382, lng: 45.3441 },
    delivery_fee: 3500,
    distance: 2.1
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
    delivery_address: 'Hodan District, Mogadishu',
    delivery_coordinates: { lat: 2.0297, lng: 45.3229 },
    delivery_fee: 4000,
    distance: 2.8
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
    delivery_address: 'Waberi, Mogadishu',
    delivery_coordinates: { lat: 2.0355, lng: 45.3511 },
    delivery_fee: 2500,
    distance: 1.5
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
    delivery_coordinates: { lat: 2.0571, lng: 45.3364 },
    delivery_fee: 4500,
    distance: 3.5,
    notes: 'Customer requested cancellation'
  }
]

const OrderDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const previousStatus = location.state?.previousStatus || 'all'

  // Find the order by ID
  const order = mockOrders.find(o => o.id === id)

  // If order not found, redirect to orders page
  useEffect(() => {
    if (!order) {
      navigate('/orders')
    }
  }, [order, navigate])

  if (!order) {
    return null
  }

  // Calculate totals
  const subtotal = parseFloat(order.total)
  const tax = 0
  const shipping = 0
  const total = subtotal + tax + shipping

  // Get customer initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  }

  const paymentStatusColors = {
    paid: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800'
  }

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title="Order Details" description={`Order ID: ${order.id}`}>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/orders', { state: { selectedStatus: previousStatus } })} className="btn-secondary text-sm">
              Back
            </button>
          </div>
        </Header>

        <div className="mt-6">
          {/* Status Badges */}
          <div className="flex gap-3 mb-6">
            <span className={`px-4 py-2 rounded-lg font-medium ${statusColors[order.status as keyof typeof statusColors]}`}>{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
            <span className={`px-4 py-2 rounded-lg font-medium ${paymentStatusColors[order.payment_status as keyof typeof paymentStatusColors]}`}>Payment {order.payment_status.charAt(0).toUpperCase() + order.payment_status.slice(1)}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Items */}
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Items</h2>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity} {item.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">TZS {(parseFloat(item.price) * item.quantity).toLocaleString()}</p>
                        <p className="text-sm text-gray-500">TZS {parseFloat(item.price).toLocaleString()} each</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>TZS {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee ({order.distance?.toFixed(1)} km)</span>
                    <span>TZS {(order.delivery_fee || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-green-600 pt-2 border-t border-gray-300">
                    <span>Total</span>
                    <span>TZS {(subtotal + (order.delivery_fee || 0)).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h2>
                <div className="text-gray-700">
                  <p>{order.delivery_address}</p>
                </div>
                {order.notes && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                    <p className="text-gray-800 bg-yellow-100 border-l-4 border-yellow-500 p-3 rounded break-words whitespace-pre-wrap">{order.notes}</p>
                  </div>
                )}
              </div>

              {/* Delivery Map */}
              {order.delivery_coordinates && (
                <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Location</h2>
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-semibold text-gray-900">{order.distance?.toFixed(1)} km</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Delivery Fee:</span>
                      <span className="font-semibold text-green-600">TZS {(order.delivery_fee || 0).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-64 rounded-lg overflow-hidden border border-gray-200">
                    <MapContainer center={[order.delivery_coordinates.lat, order.delivery_coordinates.lng]} zoom={15} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Marker position={[order.delivery_coordinates.lat, order.delivery_coordinates.lng]} />
                    </MapContainer>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Customer Info */}
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Customer</h2>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 flex-shrink-0 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">{getInitials(order.customer.name)}</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 truncate">{order.customer.name}</h3>
                    <p className="text-sm text-gray-500 truncate">{order.customer.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="truncate">{order.customer.phone}</span>
                  </div>
                </div>
              </div>

              {/* Order Info */}
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Info</h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500">Order Date</p>
                    <p className="font-medium text-gray-900">{formatDate(order.created_at)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Payment Status</p>
                    <p className="font-medium text-gray-900 capitalize">{order.payment_status}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions</h2>
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Update Status</button>
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">Print Invoice</button>
                  <button className="w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">Cancel Order</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default OrderDetailsPage

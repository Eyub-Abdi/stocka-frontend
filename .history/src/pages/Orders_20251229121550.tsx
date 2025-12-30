import DashboardLayout from '../components/DashboardLayout'

const Orders = () => {
  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Orders</h2>
          <p className="text-secondary-600">View and manage customer orders</p>
        </div>

        <div className="card">
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-secondary-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-secondary-600 mb-4">No orders yet</p>
            <p className="text-sm text-secondary-500">Customer orders will appear here</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Orders

import { useAuth } from '../hooks/useAuth'

const Orders = () => {
  const { user } = useAuth()

  return (
    <div className="container-custom py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-secondary-900">Orders</h2>
        <p className="text-secondary-600">View and manage incoming orders</p>
      </div>

      <div className="card">
        <p className="text-secondary-600">Hi {user?.username}, order management UI coming next.</p>
      </div>
    </div>
  )
}

export default Orders

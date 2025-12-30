import { useAuth } from '../hooks/useAuth'

const Products = () => {
  const { user } = useAuth()

  return (
    <div className="container-custom py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-secondary-900">Products</h2>
        <p className="text-secondary-600">Manage your catalog and stock</p>
      </div>

      <div className="card">
        <p className="text-secondary-600">Hi {user?.username}, product management UI coming next.</p>
      </div>
    </div>
  )
}

export default Products

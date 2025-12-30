import { useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import CreateProductModal from '../components/CreateProductModal'

const Products = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title="Products" description="Manage your product inventory">
          <button onClick={() => setIsModalOpen(true)} className="btn-primary focus:outline-none">
            Add Product
          </button>
        </Header>

        <div className="card">
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-secondary-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <p className="text-secondary-600 mb-4">No products yet</p>
            <p className="text-sm text-secondary-500">Start adding products to your inventory</p>
          </div>
        </div>
      </div>

      <CreateProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </DashboardLayout>
  )
}

export default Products

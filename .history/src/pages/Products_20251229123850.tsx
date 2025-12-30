import DashboardLayout from '../components/DashboardLayout'
import PageHeader from '../components/PageHeader'

const Products = () => {
  return (
    <DashboardLayout>
      <div className="p-8">
        <PageHeader 
          title="Products"
          description="Manage your product inventory"
        >
          <button className="btn-primary">Add Product</button>
        </PageHeader>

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
    </DashboardLayout>
  )
}

export default Products

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'
import CreateProductForm from '../components/CreateProductForm'
import ProductDetails from '../components/ProductDetails'
import { productsAPI } from '../api/products'

const Products = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)

  const {
    data: productsData,
    isLoading,
    refetch
  } = useQuery({
    queryKey: ['products'],
    queryFn: productsAPI.getAll
  })

  const handleSuccess = () => {
    setShowForm(false)
    refetch()
  }

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title="Products" description="Manage your product inventory">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary focus:outline-none">
            {showForm ? 'Cancel' : 'Add Product'}
          </button>
        </Header>

        {showForm ? (
          <CreateProductForm onCancel={() => setShowForm(false)} onSuccess={handleSuccess} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="card animate-pulse">
                {/* Image Skeleton */}
                <div className="h-48 bg-secondary-200 rounded-lg mb-4"></div>

                {/* Content Skeleton */}
                <div className="space-y-3">
                  {/* Title */}
                  <div className="h-6 bg-secondary-200 rounded w-3/4"></div>

                  {/* Description */}
                  <div className="space-y-2">
                    <div className="h-4 bg-secondary-200 rounded"></div>
                    <div className="h-4 bg-secondary-200 rounded w-5/6"></div>
                  </div>

                  {/* Category */}
                  <div className="flex justify-between">
                    <div className="h-4 bg-secondary-200 rounded w-20"></div>
                    <div className="h-4 bg-secondary-200 rounded w-24"></div>
                  </div>

                  {/* Package */}
                  <div className="flex justify-between">
                    <div className="h-4 bg-secondary-200 rounded w-20"></div>
                    <div className="h-4 bg-secondary-200 rounded w-16"></div>
                  </div>

                  {/* Prices */}
                  <div className="border-t border-secondary-200 pt-3 space-y-2">
                    <div className="flex justify-between">
                      <div className="h-4 bg-secondary-200 rounded w-24"></div>
                      <div className="h-4 bg-secondary-200 rounded w-20"></div>
                    </div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-secondary-200 rounded w-24"></div>
                      <div className="h-4 bg-secondary-200 rounded w-20"></div>
                    </div>
                  </div>

                  {/* Stock */}
                  <div className="flex justify-between pt-2">
                    <div className="h-4 bg-secondary-200 rounded w-16"></div>
                    <div className="h-4 bg-secondary-200 rounded w-20"></div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between pt-2">
                    <div className="h-6 bg-secondary-200 rounded w-20"></div>
                    <div className="h-4 bg-secondary-200 rounded w-24"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : !productsData?.results.length ? (
          <div className="card">
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-secondary-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <p className="text-secondary-600 mb-4">No products yet</p>
              <p className="text-sm text-secondary-500">Start adding products to your inventory</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsData.results.map(product => (
              <div key={product.id} className="card group hover:border-primary-200 transition-colors cursor-pointer" onClick={() => setSelectedProductId(product.id)}>
                {/* Product Image */}
                <div className="relative h-48 bg-secondary-100 rounded-lg overflow-hidden mb-4">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-secondary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {product.is_featured && <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full">Featured</div>}
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-secondary-900">{product.name}</h3>

                  <p className="text-sm text-secondary-600 line-clamp-2">{product.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary-600">Category:</span>
                    <span className="font-medium text-secondary-900">{product.category_name}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary-600">Package:</span>
                    <span className="font-medium text-secondary-900">
                      {parseInt(product.unit_quantity)} {product.unit}
                    </span>
                  </div>

                  <div className="border-t border-secondary-200 pt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-secondary-600">Retail Price:</span>
                      <span className="font-semibold text-secondary-900">TZS {parseFloat(product.price).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-secondary-600">Wholesale:</span>
                      <span className="font-semibold text-green-600">TZS {parseFloat(product.wholesale_price).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2">
                    <span className="text-secondary-600">Stock:</span>
                    <span className={`font-medium ${product.stock_quantity > 10 ? 'text-green-600' : product.stock_quantity > 0 ? 'text-yellow-600' : 'text-red-600'}`}>{product.stock_quantity} units</span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${product.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{product.is_available ? 'Available' : 'Unavailable'}</span>
                    <span className="text-xs text-secondary-500">{new Date(product.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Details Modal */}
        {selectedProductId && (
          <ProductDetails productId={selectedProductId} onClose={() => setSelectedProductId(null)} onUpdate={refetch} />
        )}
      </div>
    </DashboardLayout>
  )
}

export default Products

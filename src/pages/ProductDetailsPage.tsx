import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useParams, useNavigate } from 'react-router-dom'
import { productsAPI } from '../api/products'
import toast from 'react-hot-toast'
import DashboardLayout from '../layouts/DashboardLayout'
import Header from '../components/Header'

const productSchema = z.object({
  category_id: z.number().min(1, 'Category is required'),
  name: z.string().min(3, 'Name must be at least 3 characters').max(200, 'Name is too long'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  wholesale_price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  minimum_order_quantity: z.number().min(1, 'Minimum order must be at least 1'),
  stock_quantity: z.number().min(0, 'Stock cannot be negative'),
  unit: z.string().min(1, 'Unit is required'),
  unit_quantity: z.number().min(0.01, 'Quantity must be greater than 0')
})

type ProductFormData = z.infer<typeof productSchema>

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)

  const {
    data: productData,
    isLoading,
    error
  } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsAPI.getById(Number(id)),
    enabled: !!id
  })

  if (error) {
    console.error('Product fetch error:', error)
  }

  const { data: unitsData, isLoading: unitsLoading } = useQuery({
    queryKey: ['units'],
    queryFn: productsAPI.getUnits,
    staleTime: 5 * 60 * 1000
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    values: productData
      ? {
          category_id: productData.category?.id || 1,
          name: productData.name,
          description: productData.description,
          price: productData.price,
          wholesale_price: productData.wholesale_price,
          minimum_order_quantity: productData.minimum_order_quantity,
          stock_quantity: productData.stock_quantity,
          unit: productData.unit,
          unit_quantity: parseFloat(productData.unit_quantity)
        }
      : undefined
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const updateMutation = useMutation({
    mutationFn: (data: FormData) => productsAPI.update(Number(id), data),
    onSuccess: () => {
      toast.success('Product updated successfully!')
      setIsEditing(false)
      window.location.reload() // Refresh to get updated data
    },
    onError: (err: any) => {
      console.error('Update error:', err)

      const errorData = err.response?.data

      // Check if there are field-specific errors
      if (errorData?.errors) {
        const fieldErrors: string[] = []
        Object.entries(errorData.errors).forEach(([field, error]: [string, any]) => {
          const message = error.message || error.messages?.[0] || 'Invalid value'
          fieldErrors.push(message)
        })

        // Show specific field errors in toast
        if (fieldErrors.length > 0) {
          toast.error(fieldErrors.join(', '))
          return
        }
      }

      // Fallback to generic error message
      const errorMessage = errorData?.message || err.message || 'Failed to update product'
      toast.error(errorMessage)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: () => productsAPI.delete(Number(id)),
    onSuccess: () => {
      toast.success('Product deleted successfully!')
      setShowDeleteModal(false)
      queryClient.invalidateQueries({ queryKey: ['products'] })
      navigate('/products')
    },
    onError: (err: any) => {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete product'
      toast.error(errorMessage)
      setShowDeleteModal(false)
    }
  })

  const onSubmit = (data: ProductFormData) => {
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value.toString())
    })
    if (imageFile) {
      formData.append('image', imageFile)
    }
    updateMutation.mutate(formData)
  }

  const handleDelete = () => {
    deleteMutation.mutate()
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-8">
          <div className="card animate-pulse space-y-4">
            <div className="h-8 bg-secondary-200 rounded w-1/3"></div>
            <div className="h-96 bg-secondary-200 rounded"></div>
            <div className="space-y-3">
              <div className="h-4 bg-secondary-200 rounded"></div>
              <div className="h-4 bg-secondary-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!productData) {
    return (
      <DashboardLayout>
        <div className="p-8">
          <div className="card text-center py-12">
            <p className="text-secondary-600">Product not found</p>
            <button onClick={() => navigate('/products')} className="btn-primary mt-4">
              Back to Products
            </button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  const product = productData

  return (
    <DashboardLayout>
      <div className="p-8">
        <Header title={isEditing ? 'Edit Product' : product.name} description={isEditing ? 'Update product information' : product.sku}>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/products')} className="btn-secondary text-sm">
              Back
            </button>
            {!isEditing && (
              <>
                <button onClick={() => setIsEditing(true)} className="btn-secondary text-sm">
                  Edit
                </button>
                <button onClick={() => setShowDeleteModal(true)} disabled={deleteMutation.isPending} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                  Delete
                </button>
              </>
            )}
          </div>
        </Header>

        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-secondary-900 mb-3">Product Image</label>
              {imagePreview || product.image_url ? (
                <div className="relative group inline-block">
                  <img src={imagePreview || product.image_url!} alt={product.name} className="w-full max-w-md h-64 object-cover rounded-lg border-2 border-secondary-200" />
                  <button type="button" onClick={removeImage} className="absolute top-2 right-2 p-2 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full max-w-md h-64 border-2 border-dashed border-secondary-300 rounded-lg cursor-pointer bg-secondary-50 hover:bg-secondary-100">
                  <svg className="w-12 h-12 text-secondary-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm font-medium text-secondary-700">Click to upload</p>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              )}
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="name" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input {...register('name')} type="text" id="name" className="input" disabled={updateMutation.isPending} />
                {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name.message}</p>}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea {...register('description')} id="description" rows={4} className="input resize-none" disabled={updateMutation.isPending} />
                {errors.description && <p className="mt-1.5 text-sm text-red-600">{errors.description.message}</p>}
              </div>

              <div>
                <label htmlFor="unit" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Unit <span className="text-red-500">*</span>
                </label>
                <select {...register('unit')} id="unit" className="input" disabled={updateMutation.isPending || unitsLoading}>
                  <option value="">{unitsLoading ? 'Loading...' : 'Select unit'}</option>
                  {unitsData?.results.map(unit => (
                    <option key={unit.id} value={unit.code}>
                      {unit.name} ({unit.code})
                    </option>
                  ))}
                </select>
                {errors.unit && <p className="mt-1.5 text-sm text-red-600">{errors.unit.message}</p>}
              </div>

              <div>
                <label htmlFor="unit_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Package Size <span className="text-red-500">*</span>
                </label>
                <input {...register('unit_quantity', { valueAsNumber: true })} type="number" id="unit_quantity" step="0.01" className="input [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" disabled={updateMutation.isPending} />
                {errors.unit_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.unit_quantity.message}</p>}
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Retail Price <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 text-sm">TZS</span>
                  <input {...register('price')} type="text" id="price" className="input pl-12" disabled={updateMutation.isPending} />
                </div>
                {errors.price && <p className="mt-1.5 text-sm text-red-600">{errors.price.message}</p>}
              </div>

              <div>
                <label htmlFor="wholesale_price" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Wholesale Price <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 text-sm">TZS</span>
                  <input {...register('wholesale_price')} type="text" id="wholesale_price" className="input pl-12" disabled={updateMutation.isPending} />
                </div>
                {errors.wholesale_price && <p className="mt-1.5 text-sm text-red-600">{errors.wholesale_price.message}</p>}
              </div>

              <div>
                <label htmlFor="stock_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Stock Quantity <span className="text-red-500">*</span>
                </label>
                <input {...register('stock_quantity', { valueAsNumber: true })} type="number" id="stock_quantity" className="input [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" disabled={updateMutation.isPending} />
                {errors.stock_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.stock_quantity.message}</p>}
              </div>

              <div>
                <label htmlFor="minimum_order_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Min. Order Qty <span className="text-red-500">*</span>
                </label>
                <input {...register('minimum_order_quantity', { valueAsNumber: true })} type="number" id="minimum_order_quantity" className="input [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" disabled={updateMutation.isPending} />
                {errors.minimum_order_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.minimum_order_quantity.message}</p>}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-secondary-200">
              <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary" disabled={updateMutation.isPending}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Product Image */}
            {product.image_url && (
              <div className="lg:col-span-1">
                <div className="card p-0 overflow-hidden">
                  <img src={product.image_url} alt={product.name} className="w-full h-80 object-cover" />
                </div>
              </div>
            )}

            {/* Product Info */}
            <div className={`card space-y-4 ${product.image_url ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
              <div>
                <p className="text-secondary-600 break-words whitespace-pre-wrap">{product.description}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                <div>
                  <p className="text-sm text-secondary-600">Category</p>
                  <p className="font-semibold text-secondary-900">{product.category?.name || product.category_name || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Package Size</p>
                  <p className="font-semibold text-secondary-900">
                    {parseFloat(product.unit_quantity)} {product.unit}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">SKU</p>
                  <p className="font-semibold text-secondary-900">{product.sku}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Retail Price</p>
                  <p className="font-semibold text-secondary-900">TZS {parseFloat(product.price).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Wholesale Price</p>
                  <p className="font-semibold text-green-600">TZS {parseFloat(product.wholesale_price).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Stock Quantity</p>
                  <p className={`font-semibold ${product.stock_quantity > 10 ? 'text-green-600' : product.stock_quantity > 0 ? 'text-yellow-600' : 'text-red-600'}`}>{product.stock_quantity} units</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Min. Order Qty</p>
                  <p className="font-semibold text-secondary-900">{product.minimum_order_quantity} units</p>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Status</p>
                  <span className={`inline-block text-xs px-2 py-1 rounded-full ${product.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{product.is_available ? 'Available' : 'Unavailable'}</span>
                </div>
                <div>
                  <p className="text-sm text-secondary-600">Created</p>
                  <p className="font-semibold text-secondary-900">{new Date(product.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-secondary-900 mb-2">Delete Product?</h3>
            <p className="text-secondary-600 mb-6">Are you sure you want to delete "{product.name}"? This action cannot be undone and will permanently remove this product from your inventory.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} disabled={deleteMutation.isPending} className="flex-1 btn-secondary">
                Cancel
              </button>
              <button onClick={handleDelete} disabled={deleteMutation.isPending} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {deleteMutation.isPending && (
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default ProductDetailsPage

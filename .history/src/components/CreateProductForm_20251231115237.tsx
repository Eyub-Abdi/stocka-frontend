import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { productsAPI } from '../api/products'
import toast from 'react-hot-toast'

const productSchema = z.object({
  category_id: z.number().min(1, 'Category is required'),
  name: z.string().min(3, 'Name must be at least 3 characters').max(200, 'Name is too long'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  wholesale_price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  minimum_order_quantity: z.number().min(1, 'Minimum order must be at least 1'),
  stock_quantity: z.number().min(0, 'Stock cannot be negative'),
  unit: z.string().min(1, 'Unit is required'),
  unit_quantity: z.number().min(0.01, 'Quantity must be greater than 0'),
  expiry_date: z.string().min(1, 'Expiry date is required'),
  is_available: z.boolean(),
  is_featured: z.boolean()
})

type ProductFormData = z.infer<typeof productSchema>

interface CreateProductFormProps {
  onCancel: () => void
  onSuccess: () => void
}

const CreateProductForm = ({ onCancel, onSuccess }: CreateProductFormProps) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      category_id: 1,
      is_available: true,
      is_featured: false,
      minimum_order_quantity: 1,
      stock_quantity: 0,
      unit_quantity: 1
    }
  })

  // Handle image selection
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

  // Remove image
  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  // Fetch units
  const { data: unitsData, isLoading: unitsLoading } = useQuery({
    queryKey: ['units'],
    queryFn: productsAPI.getUnits,
    staleTime: 5 * 60 * 1000 // Cache for 5 minutes
  })

  const createProductMutation = useMutation({
    mutationFn: productsAPI.create,
    onSuccess: response => {
      toast.success(response.message || 'Product created successfully!')
      reset()
      onSuccess()
    },
    onError: (err: any) => {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create product'
      toast.error(errorMessage)
    }
  })

  const onSubmit = (data: ProductFormData) => {
    createProductMutation.mutate(data)
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Modern Header with Gradient */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-t-2xl px-8 py-6 text-white">
        <h2 className="text-3xl font-bold">Create New Product</h2>
        <p className="text-primary-100 mt-2">Fill in the details to add a new product to your inventory</p>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-b-2xl shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
          {/* Product Image Section - Featured */}
          <div className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-200 rounded-xl p-6">
            <label className="block text-lg font-semibold text-secondary-900 mb-4">Product Image</label>
            <div className="mt-2">
              {imagePreview ? (
                <div className="relative inline-block group">
                  <img src={imagePreview} alt="Product preview" className="w-full max-w-md h-64 object-cover rounded-xl border-2 border-primary-200 shadow-lg" />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-3 right-3 p-2 bg-white text-red-500 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-all duration-200 opacity-0 group-hover:opacity-100 focus:outline-none focus:opacity-100"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-64 max-w-md border-3 border-primary-300 border-dashed rounded-xl cursor-pointer bg-gradient-to-br from-primary-50 to-white hover:from-primary-100 hover:to-primary-50 transition-all duration-300 group">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <div className="p-4 bg-primary-100 rounded-full mb-4 group-hover:bg-primary-200 transition-colors">
                        <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <p className="mb-2 text-base font-semibold text-secondary-700">
                        Click to upload product image
                      </p>
                      <p className="text-sm text-secondary-500">PNG, JPG or WEBP (MAX. 5MB)</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={createProductMutation.isPending} />
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Basic Information Section */}
          <div className="bg-white border border-secondary-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-secondary-200">
              <div className="p-2 bg-primary-100 rounded-lg">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900">Basic Information</h3>
            </div>
            <div className="space-y-5">

          <div>
            <label htmlFor="name" className="label">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input {...register('name')} type="text" id="name" placeholder="e.g., Premium Cooking Oil 5L" className="input" disabled={createProductMutation.isPending} />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="description" className="label">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea {...register('description')} id="description" rows={3} placeholder="Describe the product..." className="input resize-none" disabled={createProductMutation.isPending} />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
          </div>

          {/* Product Image */}
          <div>
            <label className="label">Product Image</label>
            <div className="mt-2">
              {imagePreview ? (
                <div className="relative inline-block">
                  <img src={imagePreview} alt="Product preview" className="w-full max-w-sm h-48 object-cover rounded-lg border-2 border-secondary-200" />
                  <button type="button" onClick={removeImage} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors focus:outline-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-48 max-w-sm border-2 border-secondary-300 border-dashed rounded-lg cursor-pointer bg-secondary-50 hover:bg-secondary-100 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-10 h-10 mb-3 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="mb-2 text-sm text-secondary-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-secondary-500">PNG, JPG or WEBP (MAX. 5MB)</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={createProductMutation.isPending} />
                  </label>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="category_id" className="label">
                Category <span className="text-red-500">*</span>
              </label>
              <input {...register('category_id', { valueAsNumber: true })} type="number" id="category_id" placeholder="Category ID" className="input" disabled={createProductMutation.isPending} />
              {errors.category_id && <p className="mt-1 text-sm text-red-600">{errors.category_id.message}</p>}
            </div>

            <div>
              <label htmlFor="unit" className="label">
                Unit <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select {...register('unit')} id="unit" className="input appearance-none cursor-pointer pr-10" disabled={createProductMutation.isPending || unitsLoading}>
                  <option value="" disabled>
                    {unitsLoading ? 'Loading units...' : 'Select a unit'}
                  </option>
                  {unitsData?.results.map(unit => (
                    <option key={unit.id} value={unit.code}>
                      {unit.name} ({unit.code})
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  {unitsLoading ? (
                    <svg className="w-5 h-5 text-secondary-400 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </div>
              </div>
              {errors.unit && <p className="mt-1 text-sm text-red-600">{errors.unit.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="unit_quantity" className="label">
              Package Size <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input {...register('unit_quantity', { valueAsNumber: true })} type="number" id="unit_quantity" step="0.01" placeholder="e.g., 50 (for 50 KG or 50 L)" className="input" disabled={createProductMutation.isPending} />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-sm text-secondary-500">per unit</span>
              </div>
            </div>
            {errors.unit_quantity && <p className="mt-1 text-sm text-red-600">{errors.unit_quantity.message}</p>}
            <p className="mt-1 text-xs text-secondary-500">Specify the quantity per package (e.g., 50 for 50kg bags, 5 for 5L bottles)</p>
          </div>
        </div>

        {/* Pricing */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-secondary-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Pricing & Inventory
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="label">
                Retail Price <span className="text-red-500">*</span>
              </label>
              <input {...register('price')} type="text" id="price" placeholder="1200.00" className="input" disabled={createProductMutation.isPending} />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>}
            </div>

            <div>
              <label htmlFor="wholesale_price" className="label">
                Wholesale Price <span className="text-red-500">*</span>
              </label>
              <input {...register('wholesale_price')} type="text" id="wholesale_price" placeholder="1100.00" className="input" disabled={createProductMutation.isPending} />
              {errors.wholesale_price && <p className="mt-1 text-sm text-red-600">{errors.wholesale_price.message}</p>}
            </div>

            <div>
              <label htmlFor="stock_quantity" className="label">
                Stock Quantity <span className="text-red-500">*</span>
              </label>
              <input {...register('stock_quantity', { valueAsNumber: true })} type="number" id="stock_quantity" placeholder="150" className="input" disabled={createProductMutation.isPending} />
              {errors.stock_quantity && <p className="mt-1 text-sm text-red-600">{errors.stock_quantity.message}</p>}
            </div>

            <div>
              <label htmlFor="minimum_order_quantity" className="label">
                Minimum Order Qty <span className="text-red-500">*</span>
              </label>
              <input {...register('minimum_order_quantity', { valueAsNumber: true })} type="number" id="minimum_order_quantity" placeholder="2" className="input" disabled={createProductMutation.isPending} />
              {errors.minimum_order_quantity && <p className="mt-1 text-sm text-red-600">{errors.minimum_order_quantity.message}</p>}
            </div>
          </div>
        </div>

        {/* Additional Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-secondary-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Additional Details
          </h3>

          <div>
            <label htmlFor="expiry_date" className="label">
              Expiry Date <span className="text-red-500">*</span>
            </label>
            <input {...register('expiry_date')} type="date" id="expiry_date" className="input" disabled={createProductMutation.isPending} />
            {errors.expiry_date && <p className="mt-1 text-sm text-red-600">{errors.expiry_date.message}</p>}
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('is_available')} type="checkbox" className="w-4 h-4 text-primary-500 border-secondary-300 rounded focus:ring-primary-500 focus:outline-none" disabled={createProductMutation.isPending} />
              <span className="text-sm text-secondary-700 font-medium">Available for Sale</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('is_featured')} type="checkbox" className="w-4 h-4 text-primary-500 border-secondary-300 rounded focus:ring-primary-500 focus:outline-none" disabled={createProductMutation.isPending} />
              <span className="text-sm text-secondary-700 font-medium">Featured Product</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-secondary-200 flex items-center justify-end gap-3">
          <button type="button" onClick={onCancel} disabled={createProductMutation.isPending} className="btn-secondary focus:outline-none">
            Cancel
          </button>
          <button type="submit" disabled={createProductMutation.isPending} className="btn-primary focus:outline-none">
            {createProductMutation.isPending ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating...
              </span>
            ) : (
              'Create Product'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateProductForm

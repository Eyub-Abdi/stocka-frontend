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
    <div className="card">
      {/* Header */}
      <div className="border-b border-secondary-200 pb-5 mb-6">
        <h2 className="text-2xl font-bold text-secondary-900">Create New Product</h2>
        <p className="text-secondary-600 mt-1.5">Fill in the details to add a new product to your inventory</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Two Column Layout: Image + Basic Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Product Image - Left Side */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-secondary-900 mb-3">Product Image</label>
            {imagePreview ? (
              <div className="relative group">
                <img src={imagePreview} alt="Product preview" className="w-full h-72 object-cover rounded-lg border-2 border-secondary-200" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-2 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:outline-none focus:opacity-100"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-secondary-300 rounded-lg cursor-pointer bg-secondary-50 hover:bg-secondary-100 transition-colors">
                <div className="flex flex-col items-center justify-center p-6 text-center">
                  <svg className="w-12 h-12 text-secondary-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm font-medium text-secondary-700 mb-1">Click to upload</p>
                  <p className="text-xs text-secondary-500">PNG, JPG or WEBP (MAX. 5MB)</p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={createProductMutation.isPending} />
              </label>
            )}
          </div>

          {/* Basic Information - Right Side */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-secondary-900 mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('name')}
                type="text"
                id="name"
                placeholder="e.g., Premium Basmati Rice 50KG"
                className="input"
                disabled={createProductMutation.isPending}
              />
              {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-secondary-900 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register('description')}
                id="description"
                rows={4}
                placeholder="Describe the product features, quality, origin..."
                className="input resize-none"
                disabled={createProductMutation.isPending}
              />
              {errors.description && <p className="mt-1.5 text-sm text-red-600">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="category_id" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('category_id', { valueAsNumber: true })}
                  type="number"
                  id="category_id"
                  placeholder="1"
                  className="input"
                  disabled={createProductMutation.isPending}
                />
                {errors.category_id && <p className="mt-1.5 text-sm text-red-600">{errors.category_id.message}</p>}
              </div>

              <div>
                <label htmlFor="unit" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Unit <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    {...register('unit')}
                    id="unit"
                    className="input appearance-none pr-8"
                    disabled={createProductMutation.isPending || unitsLoading}
                  >
                    <option value="" disabled>
                      {unitsLoading ? 'Loading...' : 'Select unit'}
                    </option>
                    {unitsData?.results.map(unit => (
                      <option key={unit.id} value={unit.code}>
                        {unit.name} ({unit.code})
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                    <svg className="w-4 h-4 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {errors.unit && <p className="mt-1.5 text-sm text-red-600">{errors.unit.message}</p>}
              </div>

              <div>
                <label htmlFor="unit_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                  Package Size <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('unit_quantity', { valueAsNumber: true })}
                  type="number"
                  id="unit_quantity"
                  step="0.01"
                  placeholder="50"
                  className="input"
                  disabled={createProductMutation.isPending}
                />
                {errors.unit_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.unit_quantity.message}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Inventory */}
        <div className="border-t border-secondary-200 pt-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-5">Pricing & Inventory</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-semibold text-secondary-900 mb-2">
                Retail Price <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 text-sm">TZS</span>
                <input
                  {...register('price')}
                  type="text"
                  id="price"
                  placeholder="1200.00"
                  className="input pl-12"
                  disabled={createProductMutation.isPending}
                />
              </div>
              {errors.price && <p className="mt-1.5 text-sm text-red-600">{errors.price.message}</p>}
            </div>

            <div>
              <label htmlFor="wholesale_price" className="block text-sm font-semibold text-secondary-900 mb-2">
                Wholesale Price <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 text-sm">TZS</span>
                <input
                  {...register('wholesale_price')}
                  type="text"
                  id="wholesale_price"
                  placeholder="1100.00"
                  className="input pl-12"
                  disabled={createProductMutation.isPending}
                />
              </div>
              {errors.wholesale_price && <p className="mt-1.5 text-sm text-red-600">{errors.wholesale_price.message}</p>}
            </div>

            <div>
              <label htmlFor="stock_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                Stock Quantity <span className="text-red-500">*</span>
              </label>
              <input
                {...register('stock_quantity', { valueAsNumber: true })}
                type="number"
                id="stock_quantity"
                placeholder="150"
                className="input"
                disabled={createProductMutation.isPending}
              />
              {errors.stock_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.stock_quantity.message}</p>}
            </div>

            <div>
              <label htmlFor="minimum_order_quantity" className="block text-sm font-semibold text-secondary-900 mb-2">
                Min. Order Qty <span className="text-red-500">*</span>
              </label>
              <input
                {...register('minimum_order_quantity', { valueAsNumber: true })}
                type="number"
                id="minimum_order_quantity"
                placeholder="2"
                className="input"
                disabled={createProductMutation.isPending}
              />
              {errors.minimum_order_quantity && <p className="mt-1.5 text-sm text-red-600">{errors.minimum_order_quantity.message}</p>}
            </div>
          </div>
        </div>

        {/* Additional Details */}
        <div className="border-t border-secondary-200 pt-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-5">Additional Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="expiry_date" className="block text-sm font-semibold text-secondary-900 mb-2">
                Expiry Date <span className="text-red-500">*</span>
              </label>
              <input
                {...register('expiry_date')}
                type="date"
                id="expiry_date"
                className="input"
                disabled={createProductMutation.isPending}
              />
              {errors.expiry_date && <p className="mt-1.5 text-sm text-red-600">{errors.expiry_date.message}</p>}
            </div>

            <div className="flex items-end">
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    {...register('is_available')}
                    type="checkbox"
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                    disabled={createProductMutation.isPending}
                  />
                  <span className="text-sm font-medium text-secondary-700">Available for Sale</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    {...register('is_featured')}
                    type="checkbox"
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                    disabled={createProductMutation.isPending}
                  />
                  <span className="text-sm font-medium text-secondary-700">Featured</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-secondary-200">
          <button
            type="button"
            onClick={onCancel}
            disabled={createProductMutation.isPending}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createProductMutation.isPending}
            className="btn-primary"
          >
            {createProductMutation.isPending ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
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
          {/* Product Image Section - Featured */}
          <div className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-200 rounded-xl p-6">
            <label className="block text-lg font-semibold text-secondary-900 mb-4">Product Image</label>
            <div className="mt-2">
              {imagePreview ? (
                <div className="relative inline-block group">
                  <img src={imagePreview} alt="Product preview" className="w-full max-w-md h-64 object-cover rounded-xl border-2 border-primary-200" />
                  <button type="button" onClick={removeImage} className="absolute top-3 right-3 p-2 bg-white text-red-500 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-all duration-200 opacity-0 group-hover:opacity-100 focus:outline-none focus:opacity-100">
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
                      <p className="mb-2 text-base font-semibold text-secondary-700">Click to upload product image</p>
                      <p className="text-sm text-secondary-500">PNG, JPG or WEBP (MAX. 5MB)</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={createProductMutation.isPending} />
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Basic Information Section */}
          <div className="bg-white border border-secondary-200 rounded-xl p-6">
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
                <label htmlFor="name" className="label text-sm font-semibold text-secondary-700">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input {...register('name')} type="text" id="name" placeholder="e.g., Premium Basmati Rice 50KG" className="input mt-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" disabled={createProductMutation.isPending} />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="description" className="label text-sm font-semibold text-secondary-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea {...register('description')} id="description" rows={4} placeholder="Describe the product features, quality, origin..." className="input resize-none mt-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" disabled={createProductMutation.isPending} />
                {errors.description && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="category_id" className="label text-sm font-semibold text-secondary-700">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <input {...register('category_id', { valueAsNumber: true })} type="number" id="category_id" placeholder="Category ID" className="input mt-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" disabled={createProductMutation.isPending} />
                  {errors.category_id && (
                    <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                      <span>⚠</span>
                      {errors.category_id.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="unit" className="label text-sm font-semibold text-secondary-700">
                    Unit <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1">
                    <select {...register('unit')} id="unit" className="input appearance-none cursor-pointer pr-10 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" disabled={createProductMutation.isPending || unitsLoading}>
                      <option value="" disabled>
                        {unitsLoading ? 'Loading...' : 'Select unit'}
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
                  {errors.unit && (
                    <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                      <span>⚠</span>
                      {errors.unit.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="unit_quantity" className="label text-sm font-semibold text-secondary-700">
                    Package Size <span className="text-red-500">*</span>
                  </label>
                  <div className="relative mt-1">
                    <input {...register('unit_quantity', { valueAsNumber: true })} type="number" id="unit_quantity" step="0.01" placeholder="e.g., 50" className="input pr-20 focus:ring-2 focus:ring-primary-500 focus:border-primary-500" disabled={createProductMutation.isPending} />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <span className="text-sm text-secondary-500 font-medium">per unit</span>
                    </div>
                  </div>
                  {errors.unit_quantity && (
                    <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                      <span>⚠</span>
                      {errors.unit_quantity.message}
                    </p>
                  )}
                  <p className="mt-1.5 text-xs text-secondary-500">Package quantity (e.g., 50 for 50kg bags)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-white border border-secondary-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-secondary-200">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900">Pricing & Inventory</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="price" className="label text-sm font-semibold text-secondary-700">
                  Retail Price (TZS) <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">TZS</span>
                  <input {...register('price')} type="text" id="price" placeholder="1200.00" className="input pl-14 focus:ring-2 focus:ring-green-500 focus:border-green-500" disabled={createProductMutation.isPending} />
                </div>
                {errors.price && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.price.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="wholesale_price" className="label text-sm font-semibold text-secondary-700">
                  Wholesale Price (TZS) <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">TZS</span>
                  <input {...register('wholesale_price')} type="text" id="wholesale_price" placeholder="1100.00" className="input pl-14 focus:ring-2 focus:ring-green-500 focus:border-green-500" disabled={createProductMutation.isPending} />
                </div>
                {errors.wholesale_price && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.wholesale_price.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="stock_quantity" className="label text-sm font-semibold text-secondary-700">
                  Stock Quantity <span className="text-red-500">*</span>
                </label>
                <input {...register('stock_quantity', { valueAsNumber: true })} type="number" id="stock_quantity" placeholder="150" className="input mt-1 focus:ring-2 focus:ring-green-500 focus:border-green-500" disabled={createProductMutation.isPending} />
                {errors.stock_quantity && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.stock_quantity.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="minimum_order_quantity" className="label text-sm font-semibold text-secondary-700">
                  Minimum Order Qty <span className="text-red-500">*</span>
                </label>
                <input {...register('minimum_order_quantity', { valueAsNumber: true })} type="number" id="minimum_order_quantity" placeholder="2" className="input mt-1 focus:ring-2 focus:ring-green-500 focus:border-green-500" disabled={createProductMutation.isPending} />
                {errors.minimum_order_quantity && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.minimum_order_quantity.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Additional Details Section */}
          <div className="bg-white border border-secondary-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-secondary-200">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900">Additional Details</h3>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="expiry_date" className="label text-sm font-semibold text-secondary-700">
                  Expiry Date <span className="text-red-500">*</span>
                </label>
                <input {...register('expiry_date')} type="date" id="expiry_date" className="input mt-1 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" disabled={createProductMutation.isPending} />
                {errors.expiry_date && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠</span>
                    {errors.expiry_date.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-6 p-4 bg-secondary-50 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input {...register('is_available')} type="checkbox" className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500 focus:ring-2 cursor-pointer" disabled={createProductMutation.isPending} />
                  </div>
                  <span className="text-sm text-secondary-700 font-semibold group-hover:text-primary-600 transition-colors">Available for Sale</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input {...register('is_featured')} type="checkbox" className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500 focus:ring-2 cursor-pointer" disabled={createProductMutation.isPending} />
                  </div>
                  <span className="text-sm text-secondary-700 font-semibold group-hover:text-primary-600 transition-colors">Featured Product</span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4 pt-6 border-t-2 border-secondary-200">
            <button type="button" onClick={onCancel} disabled={createProductMutation.isPending} className="px-6 py-3 text-secondary-700 bg-white border-2 border-secondary-300 rounded-xl font-semibold hover:bg-secondary-50 hover:border-secondary-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-secondary-400 disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={createProductMutation.isPending} className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50">
              {createProductMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Product...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Product
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateProductForm

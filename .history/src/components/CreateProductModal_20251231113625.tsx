import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { productsAPI } from '../api/products'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

const productSchema = z.object({
  category_id: z.number().min(1, 'Category is required'),
  name: z.string().min(3, 'Name must be at least 3 characters').max(200, 'Name is too long'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  wholesale_price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
  minimum_order_quantity: z.number().min(1, 'Minimum order must be at least 1'),
  stock_quantity: z.number().min(0, 'Stock cannot be negative'),
  unit: z.string().min(1, 'Unit is required'),
  expiry_date: z.string().min(1, 'Expiry date is required'),
  is_available: z.boolean(),
  is_featured: z.boolean()
})

type ProductFormData = z.infer<typeof productSchema>

interface CreateProductModalProps {
  isOpen: boolean
  onClose: () => void
}

const CreateProductModal = ({ isOpen, onClose }: CreateProductModalProps) => {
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
      stock_quantity: 0
    }
  })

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
      onClose()
    },
    onError: (err: any) => {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create product'
      toast.error(errorMessage)
    }
  })

  const onSubmit = (data: ProductFormData) => {
    createProductMutation.mutate(data)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm"></motion.div>

          {/* Modal */}
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-secondary-200 flex items-center justify-between bg-gradient-to-r from-primary-50 to-white">
              <h2 className="text-2xl font-bold text-secondary-900">Create New Product</h2>
              <button onClick={onClose} disabled={createProductMutation.isPending} className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="px-6 py-6 space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-secondary-900 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Basic Information
                  </h3>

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
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-secondary-200 bg-secondary-50 flex items-center justify-end gap-3">
                <button type="button" onClick={onClose} disabled={createProductMutation.isPending} className="btn-secondary focus:outline-none">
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CreateProductModal

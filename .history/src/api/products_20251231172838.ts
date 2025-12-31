import api from './axios'

export interface Product {
  id: number
  name: string
  description: string
  sku: string
  price: string
  wholesale_price: string
  minimum_order_quantity: number
  stock_quantity: number
  unit: string
  unit_quantity: string
  is_available: boolean
  is_featured: boolean
  category?: {
    id: number
    name: string
    description: string
    image: string | null
    is_active: boolean
    product_count: number
    created_at: string
  }
  category_name?: string
  wholesaler_name?: string
  image_url: string | null
  average_rating: number
  review_count?: number
  created_at: string
  updated_at?: string
}

export interface Unit {
  id: number
  name: string
  code: string
  is_active: boolean
  created_at: string
}

export interface UnitsResponse {
  count: number
  next: string | null
  previous: string | null
  results: Unit[]
}

export interface CreateProductData {
  category_id: number
  name: string
  description: string
  price: string
  wholesale_price: string
  minimum_order_quantity: number
  stock_quantity: number
  unit: string
  expiry_date: string
  is_available: boolean
  is_featured: boolean
}

export interface ProductResponse {
  success: boolean
  message: string
  data: Product
}

export interface ProductsListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Product[]
}

export const productsAPI = {
  getAll: async (): Promise<ProductsListResponse> => {
    const response = await api.get('/products/')
    return response.data
  },

  create: async (data: CreateProductData | FormData): Promise<ProductResponse> => {
    const response = await api.post('/products/', data, {
      headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : undefined
    })
    return response.data
  },

  getById: async (id: number): Promise<Product> => {
    const response = await api.get(`/products/${id}/`)
    return response.data
  },

  update: async (id: number, data: CreateProductData | FormData): Promise<ProductResponse> => {
    const response = await api.patch(`/products/${id}/`, data, {
      headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : undefined
    })
    return response.data
  },

  delete: async (id: number): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete(`/products/${id}/`)
    return response.data
  },

  getUnits: async (): Promise<UnitsResponse> => {
    const response = await api.get('/products/units/')
    return response.data
  }
}

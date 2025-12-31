import api from './axios'

export interface Product {
  id: number
  category_id: number
  name: string
  description: string
  sku: string
  price: string
  wholesale_price: string
  minimum_order_quantity: number
  stock_quantity: number
  unit: string
  expiry_date: string
  is_available: boolean
  is_featured: boolean
  created_at?: string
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

export const productsAPI = {
  create: async (data: CreateProductData | FormData): Promise<ProductResponse> => {
    const response = await api.post('/products/', data, {
      headers: data instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : undefined
    })
    return response.data
  },

  getUnits: async (): Promise<UnitsResponse> => {
    const response = await api.get('/products/units/')
    return response.data
  }
}

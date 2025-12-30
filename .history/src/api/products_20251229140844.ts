import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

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

export interface CreateProductData {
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
}

export interface ProductResponse {
  success: boolean
  message: string
  data: Product
}

export const productsAPI = {
  create: async (data: CreateProductData): Promise<ProductResponse> => {
    const token = localStorage.getItem('access_token')
    const response = await axios.post(`${API_URL}/products/`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    return response.data
  },
}

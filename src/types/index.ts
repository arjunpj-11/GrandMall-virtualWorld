export interface City {
  _id: string
  name: string
  description: string
  theme: 'modern' | 'medieval' | 'futuristic' | 'tropical'
  coverImage: string
  createdAt: string
  updatedAt: string
}

export interface Building {
  _id: string
  cityId: string
  name: string
  tagline: string
  icon: string
  category: string
  position: { x: number; z: number }
  rotation: number
  modelUrl: string
  textureUrl: string
  accentColor: string
  wallColor: string
  products: Product[]
  createdAt: string
}

export interface Product {
  _id: string
  buildingId: string
  name: string
  brand: string
  description: string
  price: number
  mrp?: number
  emoji: string
  imageUrl: string
  rating: number
  reviewCount: number
  stock: number
  badge?: string
  createdAt: string
}

export interface CartItem {
  pid: string
  productId: string
  name: string
  price: number
  emoji: string
  imageUrl?: string
  buildingName: string
  buildingId: string
  qty: number
  brand: string
}

export interface ApiResponse<T> {
  data: T
  error?: string
  message?: string
}
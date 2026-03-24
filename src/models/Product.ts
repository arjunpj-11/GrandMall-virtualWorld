import mongoose, { Schema, Document } from 'mongoose'

export interface IProduct extends Document {
  buildingId: any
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
  createdAt: Date
  updatedAt: Date
}

const ProductSchema = new Schema<IProduct>(
  {
    buildingId:  { type: Schema.Types.Mixed, required: true, index: true },
    name:        { type: String, required: true, trim: true },
    brand:       { type: String, default: '' },
    description: { type: String, default: '' },
    price:       { type: Number, required: true, min: 0 },
    mrp:         { type: Number, min: 0 },
    emoji:       { type: String, default: '📦' },
    imageUrl:    { type: String, default: '' },
    rating:      { type: Number, default: 4.0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    stock:       { type: Number, default: 100 },
    badge:       { type: String },
  },
  { timestamps: true }
)

export const Product =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema)
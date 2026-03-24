import mongoose, { Schema, Document } from 'mongoose'

export interface IOrder extends Document {
  items: Array<{
    productId: string
    name: string
    price: number
    qty: number
    buildingName: string
    emoji: string
    brand: string
  }>
  total: number
  cityId: string
  status: string
  customerName: string
  createdAt: Date
}

const OrderSchema = new Schema<IOrder>(
  {
    items: [
      {
        productId:    { type: String },
        name:         { type: String, required: true },
        price:        { type: Number, required: true },
        qty:          { type: Number, required: true },
        buildingName: { type: String, default: '' },
        emoji:        { type: String, default: '📦' },
        brand:        { type: String, default: '' },
      }
    ],
    total:        { type: Number, required: true },
    cityId:       { type: String, default: '' },
    status:       { type: String, default: 'placed' },
    customerName: { type: String, default: 'Guest' },
  },
  { timestamps: true }
)

export const Order =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema)
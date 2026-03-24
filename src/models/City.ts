import mongoose, { Schema, Document } from 'mongoose'

export interface ICity extends Document {
  name: string
  description: string
  theme: string
  coverImage: string
  createdAt: Date
  updatedAt: Date
}

const CitySchema = new Schema<ICity>(
  {
    name:        { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    theme:       { type: String, enum: ['modern','medieval','futuristic','tropical'], default: 'modern' },
    coverImage:  { type: String, default: '' },
  },
  { timestamps: true }
)

export const City = mongoose.models.City || mongoose.model<ICity>('City', CitySchema)
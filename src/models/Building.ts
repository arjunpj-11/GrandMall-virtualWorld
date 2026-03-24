import mongoose, { Schema, Document } from 'mongoose'

export interface IBuilding extends Document {
  cityId: any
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
  createdAt: Date
  updatedAt: Date
}

const BuildingSchema = new Schema<IBuilding>(
  {
    cityId:      { type: Schema.Types.Mixed, required: true, index: true },
    name:        { type: String, required: true, trim: true },
    tagline:     { type: String, default: '' },
    icon:        { type: String, default: '🏪' },
    category:    { type: String, default: 'general' },
    position:    { x: { type: Number, default: 0 }, z: { type: Number, default: 0 } },
    rotation:    { type: Number, default: 0 },
    modelUrl:    { type: String, default: '' },
    textureUrl:  { type: String, default: '' },
    accentColor: { type: String, default: '#c8a96e' },
    wallColor:   { type: String, default: '#f0e6d2' },
  },
  { timestamps: true }
)

export const Building =
  mongoose.models.Building || mongoose.model<IBuilding>('Building', BuildingSchema)
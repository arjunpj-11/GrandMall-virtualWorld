import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { City } from '@/models/City'
import { Building } from '@/models/Building'
import { Product } from '@/models/Product'

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()

    // Use raw MongoDB driver to bypass Mongoose schema casting
    const mongoose = (await import('mongoose')).default
    const db = mongoose.connection.db!

    const city = await db.collection('cities').findOne({
      _id: new (await import('mongodb')).ObjectId(id)
    })
    if (!city) return NextResponse.json({ error: 'City not found' }, { status: 404 })

    // Query buildings by cityId as plain string — exactly how it was inserted
    const buildings = await db.collection('buildings').find({ cityId: id }).toArray()

    const buildingIds = buildings.map((b: any) => b._id.toString())

    const products = await db.collection('products').find({
      buildingId: { $in: buildingIds }
    }).toArray()

    const enriched = buildings.map((b: any) => ({
      _id: b._id.toString(),
      cityId: id,
      name: b.name,
      tagline: b.tagline || '',
      icon: b.icon || '🏪',
      category: b.category || 'general',
      position: b.position || { x: 0, z: 0 },
      rotation: b.rotation || 0,
      accentColor: b.accentColor || '#c8a96e',
      wallColor: b.wallColor || '#f0e6d2',
      modelUrl: b.modelUrl || '',
      textureUrl: b.textureUrl || '',
      products: products
        .filter((p: any) => p.buildingId === b._id.toString())
        .map((p: any) => ({
          _id: p._id.toString(),
          buildingId: b._id.toString(),
          name: p.name,
          brand: p.brand || '',
          description: p.description || '',
          price: p.price,
          mrp: p.mrp,
          emoji: p.emoji || '📦',
          imageUrl: p.imageUrl || '',
          rating: p.rating || 4,
          reviewCount: p.reviewCount || 0,
          stock: p.stock || 100,
          badge: p.badge || '',
        })),
    }))

    return NextResponse.json({
      data: {
        _id: id,
        name: city.name,
        description: city.description,
        theme: city.theme,
        buildings: enriched,
      }
    })
  } catch (err) {
    console.error('GET city error:', err)
    return NextResponse.json({ error: 'Failed to fetch city' }, { status: 500 })
  }
}
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()
    const body = await req.json()
    const city = await City.findByIdAndUpdate(id, body, { new: true, runValidators: true })
    if (!city) return NextResponse.json({ error: 'City not found' }, { status: 404 })
    return NextResponse.json({ data: city })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update city' }, { status: 400 })
  }
}

export async function DELETE(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()
    await City.findByIdAndDelete(id)
    const buildings = await Building.find({ cityId: id }).lean()
    const buildingIds = buildings.map((b: any) => b._id)
    await Product.deleteMany({ buildingId: { $in: buildingIds } })
    await Building.deleteMany({ cityId: id })
    return NextResponse.json({ message: 'City deleted successfully' })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete city' }, { status: 500 })
  }
}
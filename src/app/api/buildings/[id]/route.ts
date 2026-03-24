import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Building } from '@/models/Building'
import { Product } from '@/models/Product'

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()
    const building = await Building.findById(id).lean()
    if (!building) return NextResponse.json({ error: 'Building not found' }, { status: 404 })
    return NextResponse.json({ data: building })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch building' }, { status: 500 })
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
    const building = await Building.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    })
    if (!building) return NextResponse.json({ error: 'Building not found' }, { status: 404 })
    return NextResponse.json({ data: building })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update building' }, { status: 400 })
  }
}

export async function DELETE(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await connectDB()
    await Building.findByIdAndDelete(id)
    await Product.deleteMany({ buildingId: id })
    return NextResponse.json({ message: 'Building deleted successfully' })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete building' }, { status: 500 })
  }
}
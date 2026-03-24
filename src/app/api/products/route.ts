import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Product } from '@/models/Product'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const buildingId = req.nextUrl.searchParams.get('buildingId')
    const filter = buildingId ? { buildingId } : {}
    const products = await Product.find(filter).sort({ createdAt: -1 }).lean()
    return NextResponse.json({ data: products })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()
    const product = await Product.create(body)
    return NextResponse.json({ data: product }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 400 })
  }
}
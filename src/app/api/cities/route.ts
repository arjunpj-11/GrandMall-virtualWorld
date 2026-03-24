import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { City } from '@/models/City'

export async function GET() {
  try {
    await connectDB()
    const cities = await City.find({}).sort({ createdAt: -1 }).lean()
    return NextResponse.json({ data: cities })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch cities' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()
    const city = await City.create(body)
    return NextResponse.json({ data: city }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create city' }, { status: 400 })
  }
}
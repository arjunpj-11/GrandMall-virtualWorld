import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Building } from '@/models/Building'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const cityId = req.nextUrl.searchParams.get('cityId')
    const filter = cityId ? { cityId } : {}
    const buildings = await Building.find(filter).sort({ createdAt: -1 }).lean()
    return NextResponse.json({ data: buildings })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch buildings' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()
    const building = await Building.create(body)
    return NextResponse.json({ data: building }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create building' }, { status: 400 })
  }
}
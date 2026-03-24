import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Order } from '@/models/Order'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const limit = parseInt(req.nextUrl.searchParams.get('limit') || '50')
    const cityId = req.nextUrl.searchParams.get('cityId')
    const filter = cityId ? { cityId } : {}
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean()
    return NextResponse.json({ data: orders })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()

    if (!body.items || body.items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 })
    }

    if (!body.total || body.total <= 0) {
      return NextResponse.json({ error: 'Invalid total' }, { status: 400 })
    }

    const order = await Order.create({
      items:        body.items,
      total:        body.total,
      cityId:       body.cityId || '',
      customerName: body.customerName || 'Guest',
      status:       'placed',
    })

    return NextResponse.json({ data: order }, { status: 201 })
  } catch (err) {
    console.error('Order creation error:', err)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
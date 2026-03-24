'use client'

import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import type { Building, Product } from '@/types'

interface Props {
  params: { cityId: string; shopId: string }
}

export default function ShopPage({ params }: Props) {
  const [building, setBuilding] = useState<Building | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem, items } = useCartStore()

  useEffect(() => {
    async function load() {
      const [bRes, pRes] = await Promise.all([
        fetch(`/api/buildings/${params.shopId}`),
        fetch(`/api/products?buildingId=${params.shopId}`),
      ])
      const { data: b } = await bRes.json()
      const { data: p } = await pRes.json()
      setBuilding(b)
      setProducts(p)
      setLoading(false)
    }
    load()
  }, [params.shopId])

  if (loading) return <div style={{ color: '#fff', padding: 40 }}>Loading shop...</div>
  if (!building) return <div style={{ color: '#fff', padding: 40 }}>Shop not found.</div>

  return (
    <main style={{ padding: 32, background: '#f0e6d2', minHeight: '100vh' }}>
      <h1 style={{ fontFamily: 'Georgia', fontSize: 28, marginBottom: 8 }}>
        {building.icon} {building.name}
      </h1>
      <p style={{ color: '#8a7a5a', marginBottom: 32 }}>{building.tagline}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {products.map(p => {
          const inCart = items.find(i => i.pid === `${building._id}-${p._id}`)
          const disc = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0
          return (
            <div key={p._id} style={{
              background: '#fff', borderRadius: 12,
              border: '1px solid #e8ddd0', overflow: 'hidden',
            }}>
              <div style={{
                height: 120, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 52,
                background: 'linear-gradient(135deg, #faf5ee, #f0e8d8)',
              }}>
                {p.emoji}
                {disc > 0 && (
                  <span style={{
                    position: 'absolute', top: 8, right: 8,
                    background: '#c8a96e', color: '#1a1410',
                    fontSize: 9, fontWeight: 800, padding: '2px 7px',
                    borderRadius: 20,
                  }}>-{disc}%</span>
                )}
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: 9, color: '#b09060', textTransform: 'uppercase', letterSpacing: 2 }}>
                  {p.brand}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, margin: '3px 0 5px' }}>{p.name}</div>
                <div style={{ fontSize: 15, fontWeight: 900 }}>
                  ₹{p.price.toLocaleString()}
                  {p.mrp && <span style={{ fontSize: 10, color: '#b09080', textDecoration: 'line-through', marginLeft: 6 }}>₹{p.mrp.toLocaleString()}</span>}
                </div>
                <button
                  onClick={() => addItem({
                    pid: `${building._id}-${p._id}`,
                    productId: p._id,
                    name: p.name,
                    price: p.price,
                    emoji: p.emoji,
                    imageUrl: p.imageUrl,
                    buildingName: building.name,
                    buildingId: building._id,
                    brand: p.brand,
                  })}
                  style={{
                    width: '100%', marginTop: 10, padding: 9,
                    borderRadius: 7, border: 'none', cursor: 'pointer',
                    fontWeight: 800, fontSize: 11, letterSpacing: 1,
                    background: inCart
                      ? 'linear-gradient(135deg, #1a4a2a, #2a6a3a)'
                      : 'linear-gradient(135deg, #2a1f12, #3a2a18)',
                    color: inCart ? '#a0f0b0' : '#e8d5a0',
                  }}
                >
                  {inCart ? '✓ Added' : 'Add to Cart'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}
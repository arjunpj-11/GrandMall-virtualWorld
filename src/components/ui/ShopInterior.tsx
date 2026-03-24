'use client'

import { useState, useEffect } from 'react'
import { useCartStore } from '@/store/cartStore'
import type { Building, Product } from '@/types'

interface Props {
  building: Building
  onClose: () => void
}

export default function ShopInterior({ building, onClose }: Props) {
  const [products, setProducts] = useState<Product[]>([])
  const { addItem, items } = useCartStore()

  useEffect(() => {
    fetch(`/api/products?buildingId=${building._id}`)
      .then(r => r.json())
      .then(({ data }) => setProducts(data || []))
  }, [building._id])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: '#f0e6d2', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #2a1f12, #1a1308)',
        padding: '0 32px', height: 72, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid #8a6d3a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
            {building.icon}
          </div>
          <div>
            <div style={{ fontFamily: 'Georgia', fontSize: 20, color: '#e8d5a0', letterSpacing: 2 }}>{building.name}</div>
            <div style={{ fontSize: 11, color: '#8a7a5a', letterSpacing: 2 }}>{building.tagline}</div>
          </div>
        </div>
        <button
          onClick={onClose}
          style={{ padding: '9px 22px', background: 'transparent', border: '1px solid #8a6d3a', color: '#e8d5a0', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 800 }}
        >← Continue Exploring</button>
      </div>

      <div style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
        <div style={{ fontFamily: 'Georgia', fontSize: 11, color: '#c8a96e', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 20 }}>
          {building.tagline}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: 16 }}>
          {products.map(p => {
            const pid = `${building._id}-${p._id}`
            const inCart = items.find(i => i.pid === pid)
            const disc = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0
            return (
              <div key={p._id} style={{ background: '#fff', borderRadius: 12, border: '1px solid #e8ddd0', overflow: 'hidden' }}>
                <div style={{ height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, background: 'linear-gradient(135deg, #faf5ee, #f0e8d8)', position: 'relative' }}>
                  {p.emoji}
                  {disc > 0 && <div style={{ position: 'absolute', top: 8, right: 8, background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20 }}>-{disc}%</div>}
                  {p.badge && !disc && <div style={{ position: 'absolute', top: 8, right: 8, background: 'linear-gradient(135deg, #1a56a0, #2d7dd2)', color: '#fff', fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 20 }}>{p.badge}</div>}
                </div>
                <div style={{ padding: '12px 14px 14px' }}>
                  <div style={{ fontSize: 9, color: '#b09060', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 3 }}>{p.brand}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#2a1f12', marginBottom: 5 }}>{p.name}</div>
                  <div style={{ fontSize: 15, fontWeight: 900, color: '#2a1f12', marginBottom: 4 }}>
                    ₹{p.price.toLocaleString()}
                    {p.mrp && <span style={{ fontSize: 10, color: '#b09080', textDecoration: 'line-through', marginLeft: 6 }}>₹{p.mrp.toLocaleString()}</span>}
                  </div>
                  <div style={{ fontSize: 10, color: '#c8a030', marginBottom: 11 }}>★★★★☆</div>
                  <button
                    onClick={() => addItem({ pid, productId: p._id, name: p.name, price: p.price, emoji: p.emoji, imageUrl: p.imageUrl, buildingName: building.name, buildingId: building._id, brand: p.brand })}
                    style={{ width: '100%', padding: 9, borderRadius: 7, border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', background: inCart ? 'linear-gradient(135deg, #1a4a2a, #2a6a3a)' : 'linear-gradient(135deg, #2a1f12, #3a2a18)', color: inCart ? '#a0f0b0' : '#e8d5a0' }}
                  >
                    {inCart ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
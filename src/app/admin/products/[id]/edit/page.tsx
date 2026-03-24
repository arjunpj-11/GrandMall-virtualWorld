'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'

const BADGES = ['', 'New', 'Hot', 'Sale', 'Popular', 'Limited', 'Bestseller']

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [buildings, setBuildings] = useState<any[]>([])
  const [form, setForm] = useState({
    buildingId: '', name: '', brand: '', description: '',
    price: '', mrp: '', emoji: '📦', imageUrl: '',
    rating: '4.0', stock: '100', badge: '',
  })

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${id}`).then(r => r.json()),
      fetch('/api/buildings').then(r => r.json()),
    ]).then(([{ data: p }, { data: b }]) => {
      setForm({
        buildingId:  p.buildingId || '',
        name:        p.name || '',
        brand:       p.brand || '',
        description: p.description || '',
        price:       String(p.price ?? ''),
        mrp:         String(p.mrp ?? ''),
        emoji:       p.emoji || '📦',
        imageUrl:    p.imageUrl || '',
        rating:      String(p.rating ?? 4.0),
        stock:       String(p.stock ?? 100),
        badge:       p.badge || '',
      })
      setBuildings(b || [])
      setLoading(false)
    })
  }, [id])

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    fd.append('type', 'image')
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const { data } = await res.json()
      set('imageUrl', data.url)
    } catch {
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name) return alert('Product name is required')
    if (!form.price) return alert('Price is required')
    setSaving(true)
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buildingId:  form.buildingId,
          name:        form.name,
          brand:       form.brand,
          description: form.description,
          price:       parseFloat(form.price),
          mrp:         form.mrp ? parseFloat(form.mrp) : undefined,
          emoji:       form.emoji,
          imageUrl:    form.imageUrl,
          rating:      parseFloat(form.rating),
          stock:       parseInt(form.stock),
          badge:       form.badge || undefined,
        }),
      })
      if (!res.ok) throw new Error('Failed')
      router.push('/admin/products')
      router.refresh()
    } catch {
      alert('Failed to update product')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div style={{ padding: 40, color: '#8a7a5a' }}>Loading...</div>

  return (
    <div style={{ padding: 28, maxWidth: 680, overflowY: 'auto', height: '100vh' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Edit Product</h1>
        <p style={{ fontSize: 13, color: '#8a7a5a' }}>Update product details</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card title="Product details">
          <Row>
            <FormGroup label="Select building" required>
              <select style={inputStyle} value={form.buildingId} onChange={e => set('buildingId', e.target.value)}>
                <option value="">— Choose a building —</option>
                {buildings.map((b: any) => (
                  <option key={b._id} value={b._id}>{b.icon} {b.name}</option>
                ))}
              </select>
            </FormGroup>
            <FormGroup label="Brand">
              <input style={inputStyle} placeholder="e.g. Nike" value={form.brand} onChange={e => set('brand', e.target.value)} />
            </FormGroup>
          </Row>
          <FormGroup label="Product name" required>
            <input style={inputStyle} placeholder="e.g. Air Max 270" value={form.name} onChange={e => set('name', e.target.value)} />
          </FormGroup>
          <FormGroup label="Description">
            <textarea
              style={{ ...inputStyle, height: 70, resize: 'none' }}
              placeholder="Short product description..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
          </FormGroup>
        </Card>

        <Card title="Pricing & inventory">
          <Row>
            <FormGroup label="Sale price (₹)" required>
              <input style={inputStyle} type="number" placeholder="0" value={form.price} onChange={e => set('price', e.target.value)} />
            </FormGroup>
            <FormGroup label="MRP (₹)" sublabel="Optional — shows strikethrough">
              <input style={inputStyle} type="number" placeholder="0" value={form.mrp} onChange={e => set('mrp', e.target.value)} />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup label="Stock">
              <input style={inputStyle} type="number" value={form.stock} onChange={e => set('stock', e.target.value)} />
            </FormGroup>
            <FormGroup label="Badge">
              <select style={inputStyle} value={form.badge} onChange={e => set('badge', e.target.value)}>
                {BADGES.map(b => <option key={b} value={b}>{b || 'None'}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Emoji icon">
              <input style={inputStyle} placeholder="📦" value={form.emoji} onChange={e => set('emoji', e.target.value)} />
            </FormGroup>
          </Row>
          <FormGroup label="Rating (0–5)">
            <input
              style={{ ...inputStyle, width: 120 }}
              type="number" step="0.1" min="0" max="5"
              value={form.rating}
              onChange={e => set('rating', e.target.value)}
            />
          </FormGroup>
        </Card>

        <Card title="Product image">
          {form.imageUrl ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#eaf3de', border: '1px solid #c0dd97', borderRadius: 8 }}>
              <img src={form.imageUrl} alt="Product" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
              <span style={{ color: '#3b6d11', fontWeight: 700, fontSize: 13 }}>✓ Image uploaded</span>
              <button type="button" onClick={() => set('imageUrl', '')} style={{ background: 'none', border: 'none', color: '#a32d2d', cursor: 'pointer', fontSize: 12, marginLeft: 'auto' }}>Remove</button>
            </div>
          ) : (
            <label style={{ display: 'block', border: '2px dashed #e8ddc8', borderRadius: 8, padding: 20, textAlign: 'center', cursor: 'pointer', background: '#faf5ee' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>🖼️</div>
              <div style={{ fontSize: 12, color: '#8a7a5a' }}>
                {uploading ? 'Uploading...' : 'Click to upload product image (JPG, PNG, WebP)'}
              </div>
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} disabled={uploading} />
            </label>
          )}
        </Card>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20, paddingBottom: 40 }}>
          <button type="button" onClick={() => router.back()} style={cancelBtnStyle}>Cancel</button>
          <button type="submit" disabled={saving} style={saveBtnStyle}>
            {saving ? 'Saving...' : 'Update Product →'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, padding: 20, marginBottom: 16 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#2a1f12', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #e8ddc8' }}>{title}</div>
      {children}
    </div>
  )
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
      {children}
    </div>
  )
}

function FormGroup({ label, sublabel, required, children }: any) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: sublabel ? 2 : 5 }}>
        {label}{required && <span style={{ color: '#d4537e', marginLeft: 3 }}>*</span>}
      </label>
      {sublabel && <div style={{ fontSize: 10, color: '#8a7a5a', marginBottom: 5 }}>{sublabel}</div>}
      {children}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '9px 12px', borderRadius: 7,
  border: '1px solid #e8ddc8', background: '#fffdf8',
  fontSize: 13, color: '#2a1f12', outline: 'none', fontFamily: 'system-ui',
}
const saveBtnStyle: React.CSSProperties = {
  padding: '10px 22px', borderRadius: 8, border: 'none',
  background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
  color: '#1a1410', fontSize: 12, fontWeight: 700, cursor: 'pointer',
}
const cancelBtnStyle: React.CSSProperties = {
  padding: '10px 18px', borderRadius: 8, border: '1px solid #e8ddc8',
  background: 'transparent', color: '#8a7a5a', fontSize: 12, fontWeight: 700, cursor: 'pointer',
}
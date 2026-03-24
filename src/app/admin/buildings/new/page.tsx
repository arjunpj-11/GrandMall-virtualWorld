'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const CATEGORIES = ['fashion','electronics','food','sports','beauty','furniture','books','general']
const ACCENT_COLORS = ['#d4748a','#4a90d9','#2d7d46','#e8a020','#c45c96','#2255cc','#c8a96e','#8855cc']

export default function NewBuildingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [cities, setCities] = useState<any[]>([])
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({
    cityId: '', name: '', tagline: '', icon: '🏪',
    category: 'general',
    positionX: '0', positionZ: '0', rotation: '0',
    accentColor: '#c8a96e', wallColor: '#f0e6d2',
    modelUrl: '', textureUrl: '',
  })

  useEffect(() => {
    fetch('/api/cities').then(r => r.json()).then(({ data }) => setCities(data || []))
  }, [])

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleModelUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    fd.append('type', 'model')
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const { data } = await res.json()
      set('modelUrl', data.url)
    } catch {
      alert('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.cityId) return alert('Please select a city')
    if (!form.name) return alert('Building name is required')
    setLoading(true)
    try {
      const res = await fetch('/api/buildings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cityId: form.cityId,
          name: form.name,
          tagline: form.tagline,
          icon: form.icon,
          category: form.category,
          position: { x: parseFloat(form.positionX), z: parseFloat(form.positionZ) },
          rotation: parseFloat(form.rotation),
          accentColor: form.accentColor,
          wallColor: form.wallColor,
          modelUrl: form.modelUrl,
          textureUrl: form.textureUrl,
        }),
      })
      if (!res.ok) throw new Error('Failed')
      router.push('/admin/buildings')
      router.refresh()
    } catch {
      alert('Failed to create building')
    } finally {
      setLoading(false)
    }
  }

  return (
  <div style={{ padding: 28, maxWidth: 680, overflowY: 'auto', height: '100vh' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>New Building</h1>
        <p style={{ fontSize: 13, color: '#8a7a5a' }}>Add a building to a city</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Building Info */}
        <Card title="Building info">
          <Row>
            <FormGroup label="Select city" required>
              <select style={inputStyle} value={form.cityId} onChange={e => set('cityId', e.target.value)}>
                <option value="">— Choose a city —</option>
                {cities.map((c: any) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Category">
              <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </FormGroup>
          </Row>
          <FormGroup label="Building name" required>
            <input style={inputStyle} placeholder="e.g. Zara Style" value={form.name} onChange={e => set('name', e.target.value)} />
          </FormGroup>
          <Row>
            <FormGroup label="Tagline">
              <input style={inputStyle} placeholder="e.g. Clothing & Accessories" value={form.tagline} onChange={e => set('tagline', e.target.value)} />
            </FormGroup>
            <FormGroup label="Icon (emoji)">
              <input style={inputStyle} placeholder="🏪" value={form.icon} onChange={e => set('icon', e.target.value)} />
            </FormGroup>
          </Row>
        </Card>

        {/* Position */}
        <Card title="Position in city">
          <Row>
            <FormGroup label="X position" sublabel="Horizontal placement">
              <input style={inputStyle} type="number" value={form.positionX} onChange={e => set('positionX', e.target.value)} />
            </FormGroup>
            <FormGroup label="Z position" sublabel="Depth placement">
              <input style={inputStyle} type="number" value={form.positionZ} onChange={e => set('positionZ', e.target.value)} />
            </FormGroup>
            <FormGroup label="Rotation" sublabel="Radians (0 to 6.28)">
              <input style={inputStyle} type="number" step="0.1" value={form.rotation} onChange={e => set('rotation', e.target.value)} />
            </FormGroup>
          </Row>
          <div style={{ fontSize: 11, color: '#8a7a5a', marginTop: 4 }}>
            💡 Suggested positions: (-22,-18), (22,-18), (-22,18), (22,18), (0,-28), (0,28)
          </div>
        </Card>

        {/* Appearance */}
        <Card title="Appearance">
          <FormGroup label="Accent color">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              {ACCENT_COLORS.map(c => (
                <div
                  key={c}
                  onClick={() => set('accentColor', c)}
                  style={{
                    width: 28, height: 28, borderRadius: 6, background: c, cursor: 'pointer',
                    border: form.accentColor === c ? '3px solid #2a1f12' : '2px solid transparent',
                  }}
                />
              ))}
              <input style={{ ...inputStyle, width: 110 }} value={form.accentColor} onChange={e => set('accentColor', e.target.value)} />
            </div>
          </FormGroup>
          <FormGroup label="Wall color">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="color" value={form.wallColor} onChange={e => set('wallColor', e.target.value)} style={{ width: 36, height: 36, borderRadius: 6, border: '1px solid #e8ddc8', cursor: 'pointer' }} />
              <input style={{ ...inputStyle, flex: 1 }} value={form.wallColor} onChange={e => set('wallColor', e.target.value)} />
            </div>
          </FormGroup>
        </Card>

        {/* 3D Model */}
        <Card title="3D model (optional)">
          <div style={{ fontSize: 11, color: '#8a7a5a', marginBottom: 10 }}>
            Upload a .glb file. Leave empty to use the procedural building generator.
          </div>
          {form.modelUrl ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#eaf3de', border: '1px solid #c0dd97', borderRadius: 8 }}>
              <span style={{ color: '#3b6d11', fontWeight: 700, fontSize: 13 }}>✓ Model uploaded</span>
              <button type="button" onClick={() => set('modelUrl', '')} style={{ background: 'none', border: 'none', color: '#a32d2d', cursor: 'pointer', fontSize: 12, marginLeft: 'auto' }}>Remove</button>
            </div>
          ) : (
            <label style={{ display: 'block', border: '2px dashed #e8ddc8', borderRadius: 8, padding: 20, textAlign: 'center', cursor: 'pointer', background: '#faf5ee' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>📦</div>
              <div style={{ fontSize: 12, color: '#8a7a5a' }}>
                {uploading ? 'Uploading...' : 'Drop .glb file here or click to browse'}
              </div>
              <input type="file" accept=".glb,.gltf" style={{ display: 'none' }} onChange={handleModelUpload} disabled={uploading} />
            </label>
          )}
        </Card>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button type="button" onClick={() => router.back()} style={cancelBtnStyle}>Cancel</button>
          <button type="submit" disabled={loading} style={saveBtnStyle}>
            {loading ? 'Saving...' : 'Save Building →'}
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
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))`, gap: 12 }}>{children}</div>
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

const inputStyle: React.CSSProperties = { width: '100%', padding: '9px 12px', borderRadius: 7, border: '1px solid #e8ddc8', background: '#fffdf8', fontSize: 13, color: '#2a1f12', outline: 'none', fontFamily: 'system-ui' }
const saveBtnStyle: React.CSSProperties = { padding: '10px 22px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', fontSize: 12, fontWeight: 700, cursor: 'pointer' }
const cancelBtnStyle: React.CSSProperties = { padding: '10px 18px', borderRadius: 8, border: '1px solid #e8ddc8', background: 'transparent', color: '#8a7a5a', fontSize: 12, fontWeight: 700, cursor: 'pointer' }
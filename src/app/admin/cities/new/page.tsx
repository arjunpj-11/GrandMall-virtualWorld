'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewCityPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', description: '', theme: 'modern', coverImage: '',
  })

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name) return alert('City name is required')
    setLoading(true)
    try {
      const res = await fetch('/api/cities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      router.push('/admin/cities')
      router.refresh()
    } catch {
      alert('Failed to create city')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 28, maxWidth: 640 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>New City</h1>
        <p style={{ fontSize: 13, color: '#8a7a5a' }}>Create a new virtual shopping city</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card title="Basic Information">
          <FormGroup label="City name" required>
            <input
              style={inputStyle}
              placeholder="e.g. Grand Avenue"
              value={form.name}
              onChange={e => set('name', e.target.value)}
            />
          </FormGroup>
          <FormGroup label="Theme">
            <select style={inputStyle} value={form.theme} onChange={e => set('theme', e.target.value)}>
              <option value="modern">Modern</option>
              <option value="medieval">Medieval</option>
              <option value="futuristic">Futuristic</option>
              <option value="tropical">Tropical</option>
            </select>
          </FormGroup>
          <FormGroup label="Description">
            <textarea
              style={{ ...inputStyle, height: 80, resize: 'none' }}
              placeholder="Describe this city..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
          </FormGroup>
          <FormGroup label="Cover Image URL" sublabel="Upload to Cloudinary first, paste URL here">
            <input
              style={inputStyle}
              placeholder="https://res.cloudinary.com/..."
              value={form.coverImage}
              onChange={e => set('coverImage', e.target.value)}
            />
          </FormGroup>
        </Card>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
          <button type="button" onClick={() => router.back()} style={cancelBtnStyle}>Cancel</button>
          <button type="submit" disabled={loading} style={saveBtnStyle}>
            {loading ? 'Saving...' : 'Save City →'}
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

function FormGroup({ label, sublabel, required, children }: { label: string; sublabel?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: 3 }}>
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
  fontSize: 13, color: '#2a1f12', outline: 'none',
  fontFamily: 'system-ui',
}

const saveBtnStyle: React.CSSProperties = {
  padding: '10px 22px', borderRadius: 8, border: 'none',
  background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
  color: '#1a1410', fontSize: 12, fontWeight: 700,
  cursor: 'pointer', letterSpacing: 0.5,
}

const cancelBtnStyle: React.CSSProperties = {
  padding: '10px 18px', borderRadius: 8,
  border: '1px solid #e8ddc8', background: 'transparent',
  color: '#8a7a5a', fontSize: 12, fontWeight: 700, cursor: 'pointer',
}
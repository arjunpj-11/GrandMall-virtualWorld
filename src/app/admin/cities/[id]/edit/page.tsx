'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'

export default function EditCityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '', description: '', theme: 'modern', coverImage: '',
  })

  useEffect(() => {
    fetch(`/api/cities/${id}`)
      .then(r => r.json())
      .then(({ data }) => {
        setForm({
          name:        data.name || '',
          description: data.description || '',
          theme:       data.theme || 'modern',
          coverImage:  data.coverImage || '',
        })
        setLoading(false)
      })
  }, [id])

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch(`/api/cities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      router.push('/admin/cities')
      router.refresh()
    } catch {
      alert('Failed to update city')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div style={{ padding: 40, color: '#8a7a5a' }}>Loading...</div>

  return (
    <div style={{ padding: 28, maxWidth: 640, overflowY: 'auto', height: '100vh' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Edit City</h1>
        <p style={{ fontSize: 13, color: '#8a7a5a' }}>Update city details</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, padding: 20, marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#2a1f12', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #e8ddc8' }}>
            Basic Information
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: 5 }}>
              City name <span style={{ color: '#d4537e' }}>*</span>
            </label>
            <input
              style={inputStyle}
              placeholder="e.g. Grand Avenue"
              value={form.name}
              onChange={e => set('name', e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: 5 }}>Theme</label>
            <select style={inputStyle} value={form.theme} onChange={e => set('theme', e.target.value)}>
              <option value="modern">Modern</option>
              <option value="medieval">Medieval</option>
              <option value="futuristic">Futuristic</option>
              <option value="tropical">Tropical</option>
            </select>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: 5 }}>Description</label>
            <textarea
              style={{ ...inputStyle, height: 80, resize: 'none' }}
              placeholder="Describe this city..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#2a1f12', marginBottom: 5 }}>Cover Image URL</label>
            <input
              style={inputStyle}
              placeholder="https://res.cloudinary.com/..."
              value={form.coverImage}
              onChange={e => set('coverImage', e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => router.back()} style={cancelBtnStyle}>Cancel</button>
          <button type="submit" disabled={saving} style={saveBtnStyle}>
            {saving ? 'Saving...' : 'Update City →'}
          </button>
        </div>
      </form>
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
'use client'

import { useRouter } from 'next/navigation'

interface Props {
  id: string
  type: 'cities' | 'buildings' | 'products'
}

export default function DeleteButton({ id, type }: Props) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this? This cannot be undone.')) return
    try {
      const res = await fetch(`/api/${type}/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed')
      router.refresh()
    } catch {
      alert('Delete failed')
    }
  }

  return (
    <button
      onClick={handleDelete}
      style={{
        fontSize: 11, color: '#a32d2d', fontWeight: 700,
        padding: '4px 10px', border: '1px solid #f09595',
        borderRadius: 5, background: 'transparent', cursor: 'pointer',
      }}
    >
      Delete
    </button>
  )
}
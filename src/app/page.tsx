import Link from 'next/link'
import type { City } from '@/types'

async function getCities(): Promise<City[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/cities`,
      { next: { revalidate: 60 } }
    )
    if (!res.ok) return []
    const { data } = await res.json()
    return data
  } catch {
    return []
  }
}

export default async function HomePage() {
  const cities = await getCities()

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 60%, #1a2a3a 0%, #0a0e14 70%)',
      fontFamily: 'sans-serif',
      color: '#fff',
      padding: '48px 24px',
      overflow: 'auto',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{
          textAlign: 'center', fontSize: 42, fontWeight: 700,
          letterSpacing: 8, color: '#e8d5a0', marginBottom: 8,
          fontFamily: 'Georgia, serif',
        }}>
          GRAND MALL
        </h1>
        <p style={{
          textAlign: 'center', color: '#6a7a8a',
          letterSpacing: 4, marginBottom: 64, fontSize: 12,
        }}>
          SELECT A CITY TO EXPLORE
        </p>

        {cities.length === 0 && (
          <div style={{ textAlign: 'center', color: '#4a5a3a', fontSize: 14 }}>
            No cities yet. Create one in the admin panel.
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {cities.map(city => (
            <Link
              key={city._id}
              href={`/city/${city._id}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                background: 'rgba(15,12,8,0.88)',
                border: '1px solid rgba(200,169,110,0.35)',
                borderRadius: 16,
                overflow: 'hidden',
                transition: 'all 0.22s',
                cursor: 'pointer',
              }}>
                <div style={{
                  height: 160,
                  background: 'linear-gradient(135deg, #1a2a1a, #0a1a0a)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 64,
                }}>
                  {city.theme === 'modern' ? '🌆'
                    : city.theme === 'medieval' ? '🏰'
                    : city.theme === 'futuristic' ? '🚀'
                    : '🌴'}
                </div>
                <div style={{ padding: '20px 24px' }}>
                  <h2 style={{ fontSize: 20, color: '#e8d5a0', marginBottom: 6, fontFamily: 'Georgia, serif' }}>
                    {city.name}
                  </h2>
                  <p style={{ fontSize: 13, color: '#8a9a8a', marginBottom: 16, lineHeight: 1.6 }}>
                    {city.description || 'A virtual shopping world'}
                  </p>
                  <span style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
                    color: '#1a1410',
                    padding: '8px 20px',
                    borderRadius: 8,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                  }}>
                    Enter City →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
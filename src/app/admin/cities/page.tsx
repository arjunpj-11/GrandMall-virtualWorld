export const dynamic = 'force-dynamic'

import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'
import { connectDB } from '@/lib/db'
import { City } from '@/models/City'

async function getCities() {
  try {
    await connectDB()
    const cities = await City.find({}).sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(cities))
  } catch (e) {
    console.error(e)
    return []
  }
}
export default async function CitiesPage() {
  const cities = await getCities()

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Cities</h1>
          <p style={{ fontSize: 13, color: '#8a7a5a' }}>{cities.length} cities total</p>
        </div>
        <Link href="/admin/cities/new">
          <div style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            + New City
          </div>
        </Link>
      </div>

      <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, overflow: 'hidden' }}>
        {cities.length === 0 ? (
          <div style={{ padding: '48px 18px', textAlign: 'center', color: '#8a7a5a' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🌆</div>
            <div style={{ fontSize: 14, marginBottom: 8 }}>No cities yet</div>
            <Link href="/admin/cities/new" style={{ color: '#8a6d3a', fontWeight: 700, fontSize: 13 }}>Create your first city →</Link>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f5f0e8' }}>
                {['City', 'Theme', 'Description', 'Created', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#8a7a5a', letterSpacing: 1, textTransform: 'uppercase', borderBottom: '1px solid #e8ddc8' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cities.map((city: any) => (
                <tr key={city._id} style={{ borderBottom: '1px solid #f0e8d8' }}>
                  <td style={{ padding: '12px 18px', fontWeight: 700, color: '#2a1f12' }}>{city.name}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ background: '#e6f1fb', color: '#185fa5', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>{city.theme}</span>
                  </td>
                  <td style={{ padding: '12px 18px', color: '#8a7a5a', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{city.description || '—'}</td>
                  <td style={{ padding: '12px 18px', color: '#8a7a5a', fontSize: 11 }}>{new Date(city.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link href={`/admin/cities/${city._id}/edit`} style={{ fontSize: 11, color: '#8a6d3a', fontWeight: 700, textDecoration: 'none', padding: '4px 10px', border: '1px solid #e8ddc8', borderRadius: 5 }}>Edit</Link>
                      <DeleteButton id={city._id} type="cities" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
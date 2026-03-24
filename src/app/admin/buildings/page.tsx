export const dynamic = 'force-dynamic'

import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'
import { connectDB } from '@/lib/db'
import { Building } from '@/models/Building'

async function getBuildings() {
  try {
    await connectDB()
    const buildings = await Building.find({}).sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(buildings))
  } catch (e) {
    console.error(e)
    return []
  }
}

export default async function BuildingsPage() {
  const buildings = await getBuildings()

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Buildings</h1>
          <p style={{ fontSize: 13, color: '#8a7a5a' }}>{buildings.length} buildings total</p>
        </div>
        <Link href="/admin/buildings/new">
          <div style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            + New Building
          </div>
        </Link>
      </div>

      <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, overflow: 'hidden' }}>
        {buildings.length === 0 ? (
          <div style={{ padding: '48px 18px', textAlign: 'center', color: '#8a7a5a' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏪</div>
            <div style={{ fontSize: 14, marginBottom: 8 }}>No buildings yet</div>
            <Link href="/admin/buildings/new" style={{ color: '#8a6d3a', fontWeight: 700, fontSize: 13 }}>Add your first building →</Link>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f5f0e8' }}>
                {['Building', 'Category', 'Position', 'Colors', 'Model', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#8a7a5a', letterSpacing: 1, textTransform: 'uppercase', borderBottom: '1px solid #e8ddc8' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {buildings.map((b: any) => (
                <tr key={b._id} style={{ borderBottom: '1px solid #f0e8d8' }}>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 18 }}>{b.icon || '🏪'}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: '#2a1f12' }}>{b.name}</div>
                        <div style={{ fontSize: 10, color: '#8a7a5a' }}>{b.tagline}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ background: '#e6f1fb', color: '#185fa5', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>{b.category}</span>
                  </td>
                  <td style={{ padding: '12px 18px', fontSize: 11, color: '#8a7a5a', fontFamily: 'monospace' }}>
                    x:{b.position?.x}, z:{b.position?.z}
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <div style={{ width: 20, height: 20, borderRadius: 4, background: b.accentColor, border: '1px solid #e8ddc8' }} title={b.accentColor} />
                      <div style={{ width: 20, height: 20, borderRadius: 4, background: b.wallColor, border: '1px solid #e8ddc8' }} title={b.wallColor} />
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', fontSize: 11 }}>
                    {b.modelUrl
                      ? <span style={{ color: '#3b6d11', fontWeight: 700 }}>✓ Custom</span>
                      : <span style={{ color: '#8a7a5a' }}>Procedural</span>}
                  </td>
                  <td style={{ padding: '12px 18px' }}>
  <div style={{ display: 'flex', gap: 8 }}>
    <Link
      href={`/admin/buildings/${b._id}/edit`}
      style={{ fontSize: 11, color: '#8a6d3a', fontWeight: 700, textDecoration: 'none', padding: '4px 10px', border: '1px solid #e8ddc8', borderRadius: 5 }}
    >Edit</Link>
    <DeleteButton id={b._id} type="buildings" />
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
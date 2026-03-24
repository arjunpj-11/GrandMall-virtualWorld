export const dynamic = 'force-dynamic'

import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'
import { connectDB } from '@/lib/db'
import { Product } from '@/models/Product'

async function getProducts() {
  try {
    await connectDB()
    const products = await Product.find({}).sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(products))
  } catch (e) {
    console.error(e)
    return []
  }
}
export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Products</h1>
          <p style={{ fontSize: 13, color: '#8a7a5a' }}>{products.length} products total</p>
        </div>
        <Link href="/admin/products/new">
          <div style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            + New Product
          </div>
        </Link>
      </div>

      <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, overflow: 'hidden' }}>
        {products.length === 0 ? (
          <div style={{ padding: '48px 18px', textAlign: 'center', color: '#8a7a5a' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
            <div style={{ fontSize: 14, marginBottom: 8 }}>No products yet</div>
            <Link href="/admin/products/new" style={{ color: '#8a6d3a', fontWeight: 700, fontSize: 13 }}>Add your first product →</Link>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f5f0e8' }}>
                {['Product', 'Price', 'MRP', 'Stock', 'Badge', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: '#8a7a5a', letterSpacing: 1, textTransform: 'uppercase', borderBottom: '1px solid #e8ddc8' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p: any) => (
                <tr key={p._id} style={{ borderBottom: '1px solid #f0e8d8' }}>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 20 }}>{p.emoji}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: '#2a1f12' }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: '#8a7a5a' }}>{p.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', fontWeight: 700, color: '#2a1f12' }}>₹{p.price?.toLocaleString()}</td>
                  <td style={{ padding: '12px 18px', color: '#8a7a5a', textDecoration: 'line-through', fontSize: 11 }}>
                    {p.mrp ? `₹${p.mrp.toLocaleString()}` : '—'}
                  </td>
                  <td style={{ padding: '12px 18px', color: '#2a1f12' }}>{p.stock}</td>
                  <td style={{ padding: '12px 18px' }}>
                    {p.badge
                      ? <span style={{ background: '#e6f1fb', color: '#185fa5', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>{p.badge}</span>
                      : <span style={{ color: '#c8c0b0', fontSize: 11 }}>—</span>}
                  </td>
                  <td style={{ padding: '12px 18px' }}>
  <div style={{ display: 'flex', gap: 8 }}>
    <Link
      href={`/admin/products/${p._id}/edit`}
      style={{ fontSize: 11, color: '#8a6d3a', fontWeight: 700, textDecoration: 'none', padding: '4px 10px', border: '1px solid #e8ddc8', borderRadius: 5 }}
    >Edit</Link>
    <DeleteButton id={p._id} type="products" />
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
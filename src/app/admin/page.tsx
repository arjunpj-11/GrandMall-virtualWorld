export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { connectDB } from '@/lib/db'
import { City } from '@/models/City'
import { Building } from '@/models/Building'
import { Product } from '@/models/Product'
import { Order } from '@/models/Order'

async function getStats() {
  try {
    await connectDB()
    const [cities, buildings, products, orders] = await Promise.all([
      City.find({}).sort({ createdAt: -1 }).lean(),
      Building.find({}).lean(),
      Product.find({}).lean(),
      Order.find({}).sort({ createdAt: -1 }).lean(),
    ])

    const revenue = (orders as any[]).reduce((s: number, o: any) => s + (o.total || 0), 0)

    return {
      cities:       cities.length,
      buildings:    buildings.length,
      products:     products.length,
      orders:       orders.length,
      revenue:      revenue,
      recentCities: JSON.parse(JSON.stringify(cities.slice(0, 5))),
      recentOrders: JSON.parse(JSON.stringify((orders as any[]).slice(0, 5))),
    }
  } catch (e) {
    console.error(e)
    return {
      cities: 0, buildings: 0, products: 0,
      orders: 0, revenue: 0,
      recentCities: [], recentOrders: [],
    }
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  return (
    <div style={{ padding: 28, overflowY: 'auto', height: '100vh' }}>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, color: '#2a1f12', fontFamily: 'Georgia', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: '#8a7a5a' }}>Welcome back. Here is what is happening in Grand Mall.</p>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Cities',    value: stats.cities,    icon: '🌆', href: '/admin/cities',    color: '#5dcaa5' },
          { label: 'Buildings', value: stats.buildings, icon: '🏪', href: '/admin/buildings', color: '#7f77dd' },
          { label: 'Products',  value: stats.products,  icon: '📦', href: '/admin/products',  color: '#d4537e' },
          { label: 'Orders',    value: stats.orders,    icon: '🧾', href: '#',                color: '#e8a020' },
        ].map(s => (
          <Link key={s.label} href={s.href} style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#fffdf8', border: '1px solid #e8ddc8',
              borderRadius: 10, padding: '18px 20px',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: s.color + '22', border: `1px solid ${s.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, color: '#2a1f12', fontFamily: 'Georgia' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 11, color: '#8a7a5a', letterSpacing: 1, textTransform: 'uppercase' }}>
                  {s.label}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Revenue card */}
      <div style={{
        background: '#fffdf8', border: '1px solid #e8ddc8',
        borderRadius: 10, padding: '18px 20px',
        display: 'flex', alignItems: 'center', gap: 14,
        marginBottom: 28,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: '#c8a96e22', border: '1px solid #c8a96e44',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>💰</div>
        <div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#2a1f12', fontFamily: 'Georgia' }}>
            ₹{stats.revenue.toLocaleString()}
          </div>
          <div style={{ fontSize: 11, color: '#8a7a5a', letterSpacing: 1, textTransform: 'uppercase' }}>
            Total Revenue
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 14, color: '#2a1f12', fontWeight: 700, marginBottom: 12 }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: '+ New City',     href: '/admin/cities/new' },
            { label: '+ New Building', href: '/admin/buildings/new' },
            { label: '+ New Product',  href: '/admin/products/new' },
          ].map(a => (
            <Link key={a.label} href={a.href} style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '9px 18px', borderRadius: 8,
                background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
                color: '#1a1410', fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
                cursor: 'pointer',
              }}>{a.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Cities */}
      <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{
          padding: '14px 18px', borderBottom: '1px solid #e8ddc8',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: '#2a1f12' }}>Recent Cities</h2>
          <Link href="/admin/cities" style={{ fontSize: 11, color: '#8a6d3a', textDecoration: 'none', fontWeight: 700 }}>
            View all →
          </Link>
        </div>

        {stats.recentCities.length === 0 ? (
          <div style={{ padding: '32px 18px', textAlign: 'center', color: '#8a7a5a', fontSize: 13 }}>
            No cities yet.{' '}
            <Link href="/admin/cities/new" style={{ color: '#8a6d3a', fontWeight: 700 }}>
              Create your first city →
            </Link>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f5f0e8' }}>
                {['City', 'Theme', 'Created', 'Actions'].map(h => (
                  <th key={h} style={{
                    padding: '10px 18px', textAlign: 'left',
                    fontSize: 10, fontWeight: 700, color: '#8a7a5a',
                    letterSpacing: 1, textTransform: 'uppercase',
                    borderBottom: '1px solid #e8ddc8',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.recentCities.map((city: any) => (
                <tr key={city._id} style={{ borderBottom: '1px solid #f0e8d8' }}>
                  <td style={{ padding: '12px 18px', fontWeight: 600, color: '#2a1f12' }}>{city.name}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{
                      background: '#e6f1fb', color: '#185fa5',
                      fontSize: 10, fontWeight: 700,
                      padding: '2px 8px', borderRadius: 20,
                    }}>{city.theme}</span>
                  </td>
                  <td style={{ padding: '12px 18px', color: '#8a7a5a', fontSize: 11 }}>
                    {new Date(city.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <Link
                      href={`/admin/cities/${city._id}/edit`}
                      style={{ fontSize: 11, color: '#8a6d3a', fontWeight: 700, textDecoration: 'none' }}
                    >Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Recent Orders */}
      <div style={{ background: '#fffdf8', border: '1px solid #e8ddc8', borderRadius: 10, overflow: 'hidden', marginBottom: 40 }}>
        <div style={{
          padding: '14px 18px', borderBottom: '1px solid #e8ddc8',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: '#2a1f12' }}>Recent Orders</h2>
          <span style={{ fontSize: 11, color: '#8a7a5a' }}>{stats.orders} total</span>
        </div>

        {stats.recentOrders.length === 0 ? (
          <div style={{ padding: '32px 18px', textAlign: 'center', color: '#8a7a5a', fontSize: 13 }}>
            No orders yet. Orders will appear here after customers checkout.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f5f0e8' }}>
                {['Order ID', 'Items', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} style={{
                    padding: '10px 18px', textAlign: 'left',
                    fontSize: 10, fontWeight: 700, color: '#8a7a5a',
                    letterSpacing: 1, textTransform: 'uppercase',
                    borderBottom: '1px solid #e8ddc8',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order: any) => (
                <tr key={order._id} style={{ borderBottom: '1px solid #f0e8d8' }}>
                  <td style={{ padding: '12px 18px', fontFamily: 'monospace', fontSize: 11, color: '#8a7a5a' }}>
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td style={{ padding: '12px 18px', color: '#2a1f12' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {order.items?.slice(0, 3).map((item: any, idx: number) => (
                        <span key={idx} style={{ fontSize: 14 }}>{item.emoji}</span>
                      ))}
                      {order.items?.length > 3 && (
                        <span style={{ fontSize: 11, color: '#8a7a5a' }}>+{order.items.length - 3}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 11, color: '#8a7a5a', marginTop: 2 }}>
                      {order.items?.length} item{order.items?.length !== 1 ? 's' : ''}
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', fontWeight: 700, color: '#2a1f12', fontFamily: 'Georgia' }}>
                    ₹{order.total?.toLocaleString()}
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{
                      background: '#eaf3de', color: '#3b6d11',
                      fontSize: 10, fontWeight: 700,
                      padding: '2px 8px', borderRadius: 20,
                      textTransform: 'uppercase',
                    }}>{order.status}</span>
                  </td>
                  <td style={{ padding: '12px 18px', color: '#8a7a5a', fontSize: 11 }}>
                    {new Date(order.createdAt).toLocaleDateString()}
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
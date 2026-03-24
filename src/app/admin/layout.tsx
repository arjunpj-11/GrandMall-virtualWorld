import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f0e8', overflow: 'auto' }}>

      {/* SIDEBAR */}
      <div style={{
        width: 220, background: '#1e1710', flexShrink: 0,
        display: 'flex', flexDirection: 'column', minHeight: '100vh',
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid rgba(200,169,110,0.15)' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, marginBottom: 8,
          }}>🏬</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#e8d5a0', letterSpacing: 2 }}>GRAND MALL</div>
          <div style={{ fontSize: 9, color: '#5a6a4a', letterSpacing: 1, marginTop: 1 }}>ADMIN PANEL</div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '14px 10px', flex: 1 }}>
          <div style={{ fontSize: 9, color: '#4a5a3a', letterSpacing: 2, padding: '0 8px', marginBottom: 6, textTransform: 'uppercase' }}>
            Overview
          </div>
          <NavItem href="/admin" label="Dashboard" icon="📊" />

          <div style={{ fontSize: 9, color: '#4a5a3a', letterSpacing: 2, padding: '0 8px', margin: '14px 0 6px', textTransform: 'uppercase' }}>
            Manage
          </div>
          <NavItem href="/admin/cities" label="Cities" icon="🌆" />
          <NavItem href="/admin/buildings" label="Buildings" icon="🏪" />
          <NavItem href="/admin/products" label="Products" icon="📦" />
        </nav>

        {/* Footer */}
        <div style={{ padding: 14, borderTop: '1px solid rgba(200,169,110,0.1)' }}>
          <Link href="/" style={{ fontSize: 11, color: '#5a6a4a', textDecoration: 'none' }}>
            ← Back to Mall
          </Link>
        </div>
      </div>

      {/* MAIN */}
      {/* MAIN */}
<div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto', height: '100vh' }}>
  {children}
</div>
    </div>
  )
}

function NavItem({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '9px 10px', borderRadius: 8, marginBottom: 2,
        color: '#a09070', fontSize: 12, fontWeight: 600,
      }}>
        <span style={{ fontSize: 14 }}>{icon}</span>
        {label}
      </div>
    </Link>
  )
}
'use client'

import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'

export default function HUD() {
  const count = useCartStore(s => s.count())
  const setCartPanelOpen = useUIStore(s => s.setCartPanelOpen)

  return (
    <>
      {/* Top HUD */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 30,
        padding: '16px 24px 0',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        pointerEvents: 'none',
      }}>
        <div style={{
          background: 'rgba(15,12,8,0.88)',
          border: '1px solid rgba(200,169,110,0.35)',
          borderRadius: 12, padding: '10px 18px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
          }}>🏬</div>
          <div>
            <div style={{ fontFamily: 'Georgia', fontSize: 14, color: '#e8d5a0', letterSpacing: 2 }}>GRAND MALL</div>
            <div style={{ fontSize: 9, color: '#7a8a7a', letterSpacing: 2 }}>VIRTUAL WORLD</div>
          </div>
        </div>

        <div style={{ pointerEvents: 'all' }}>
          <button
            onClick={() => setCartPanelOpen(true)}
            style={{
              background: 'rgba(15,12,8,0.88)',
              border: '1px solid rgba(200,169,110,0.35)',
              borderRadius: '12px 4px 12px 12px',
              padding: '10px 18px',
              display: 'flex', alignItems: 'center', gap: 10,
              cursor: 'pointer', color: '#e8d5a0',
              fontSize: 13, fontWeight: 700,
            }}
          >
            <span style={{ fontSize: 18 }}>🛍️</span>
            <span>My Cart</span>
            <div style={{
              background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
              color: '#fff', borderRadius: '50%',
              width: 20, height: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 800,
            }}>{count}</div>
          </button>
        </div>
      </div>

      {/* Bottom controls */}
      <div style={{
        position: 'fixed', bottom: 18, left: 24, zIndex: 30,
        background: 'rgba(15,12,8,0.88)',
        border: '1px solid rgba(200,169,110,0.35)',
        borderRadius: 10, padding: '10px 16px',
        fontSize: 11, color: '#8a9a8a', lineHeight: 2,
        pointerEvents: 'none',
      }}>
        <b style={{ color: '#e8d5a0' }}>W A S D</b> Move &nbsp;·&nbsp;
        <b style={{ color: '#e8d5a0' }}>Mouse</b> Look &nbsp;·&nbsp;
        <b style={{ color: '#e8d5a0' }}>E</b> Enter Shop &nbsp;·&nbsp;
        <b style={{ color: '#e8d5a0' }}>Esc</b> Unlock
      </div>
    </>
  )
}
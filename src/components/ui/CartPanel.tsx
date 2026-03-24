'use client'

import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'

export default function CartPanel() {
  const { items, removeItem, changeQty, total } = useCartStore()
  const { cartPanelOpen, setCartPanelOpen, setCheckoutOpen } = useUIStore()

  return (
    <div style={{
      position: 'fixed', top: 0, right: cartPanelOpen ? 0 : -440,
      width: 420, height: '100vh',
      background: 'linear-gradient(180deg, #2a2018, #1a1410)',
      borderLeft: '1px solid #8a6d3a',
      zIndex: 60, transition: 'right 0.38s cubic-bezier(0.4,0,0.2,1)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        padding: 22, borderBottom: '1px solid rgba(200,169,110,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <h2 style={{ fontFamily: 'Georgia', fontSize: 16, color: '#e8d5a0', letterSpacing: 2 }}>
          🛍️ My Cart
        </h2>
        <button
          onClick={() => setCartPanelOpen(false)}
          style={{
            background: 'none', border: '1px solid rgba(200,169,110,0.2)',
            color: '#7a6a4a', fontSize: 18, cursor: 'pointer',
            borderRadius: 6, width: 30, height: 30,
          }}
        >✕</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>🛍️</div>
            <div style={{ fontFamily: 'Georgia', color: '#e8d5a0', fontSize: 13, letterSpacing: 2 }}>
              CART IS EMPTY
            </div>
          </div>
        ) : (
          items.map(item => (
            <div key={item.pid} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start',
              padding: '14px 0', borderBottom: '1px solid rgba(200,169,110,0.1)',
            }}>
              <div style={{ fontSize: 28 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#e8d5a0' }}>
                  {item.name}{item.qty > 1 ? ` x${item.qty}` : ''}
                </div>
                <div style={{ fontSize: 10, color: '#7a6a4a', margin: '2px 0' }}>{item.buildingName}</div>
                <div style={{ fontFamily: 'Georgia', fontSize: 13, color: '#c8a96e' }}>
                  ₹{(item.price * item.qty).toLocaleString()}
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 5 }}>
                  <button onClick={() => changeQty(item.pid, -1)} style={{ background: '#2a1f12', border: 'none', color: '#c8a96e', width: 20, height: 20, borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>-</button>
                  <span style={{ fontSize: 11, color: '#e8d5a0' }}>{item.qty}</span>
                  <button onClick={() => changeQty(item.pid, 1)} style={{ background: '#2a1f12', border: 'none', color: '#c8a96e', width: 20, height: 20, borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>+</button>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.pid)}
                style={{ background: 'none', border: 'none', color: '#5a4a2a', cursor: 'pointer', fontSize: 14 }}
              >✕</button>
            </div>
          ))
        )}
      </div>

      <div style={{ padding: 20, borderTop: '1px solid rgba(200,169,110,0.15)' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: 'Georgia', fontSize: 15, fontWeight: 600,
          color: '#e8d5a0', marginBottom: 14,
        }}>
          <span>Total</span>
          <span>₹{total().toLocaleString()}</span>
        </div>
        <button
          onClick={() => { setCartPanelOpen(false); setCheckoutOpen(true) }}
          disabled={items.length === 0}
          style={{
            width: '100%', padding: 14,
            background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)',
            color: '#1a1410', border: 'none', borderRadius: 8,
            fontSize: 12, fontWeight: 800, cursor: 'pointer',
            letterSpacing: 1.5, textTransform: 'uppercase',
          }}
        >
          Checkout →
        </button>
      </div>
    </div>
  )
}
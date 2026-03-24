'use client'

import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'

export default function CheckoutModal() {
  const { items, total, clearCart } = useCartStore()
  const { checkoutOpen, setCheckoutOpen, setSuccessOpen } = useUIStore()

  async function placeOrder() {
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            qty: i.qty,
            buildingName: i.buildingName,
            emoji: i.emoji,
          })),
          total: total(),
        }),
      })
    } catch (e) {
      console.error('Order failed', e)
    }
    clearCart()
    setCheckoutOpen(false)
    setSuccessOpen(true)
  }

  if (!checkoutOpen) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 80,
      background: 'rgba(10,8,4,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: 'linear-gradient(160deg, #2a2018, #1a1410)',
        border: '1px solid #8a6d3a', borderRadius: 16,
        width: '90%', maxWidth: 520, overflow: 'hidden',
      }}>
        <div style={{ padding: '22px 28px 16px', borderBottom: '1px solid rgba(200,169,110,0.2)', display: 'flex', justifyContent: 'space-between' }}>
          <h2 style={{ fontFamily: 'Georgia', fontSize: 18, color: '#e8d5a0', letterSpacing: 2 }}>Order Summary</h2>
          <span style={{ color: '#7a6a4a', fontSize: 12 }}>{items.reduce((a,c) => a+c.qty, 0)} items</span>
        </div>
        <div style={{ padding: '20px 28px 28px' }}>
          <div style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(200,169,110,0.15)', borderRadius: 10, padding: 14, marginBottom: 16, maxHeight: 200, overflowY: 'auto' }}>
            {items.map(item => (
              <div key={item.pid} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#a09070', padding: '5px 0', borderBottom: '1px solid rgba(200,169,110,0.08)' }}>
                <span>{item.emoji} {item.name}{item.qty > 1 ? ` x${item.qty}` : ''}</span>
                <span>₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 900, color: '#e8d5a0', padding: '14px 0 0', fontFamily: 'Georgia' }}>
            <span>Grand Total</span>
            <span>₹{total().toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button
              onClick={placeOrder}
              style={{ flex: 1, padding: 13, background: 'linear-gradient(135deg, #8a6d3a, #c8a96e)', color: '#1a1410', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 800, cursor: 'pointer', letterSpacing: 1 }}
            >✓ Place Order</button>
            <button
              onClick={() => setCheckoutOpen(false)}
              style={{ padding: '13px 20px', background: 'transparent', border: '1px solid rgba(200,169,110,0.25)', color: '#7a6a4a', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}
            >Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}
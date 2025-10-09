import React, { useMemo, useState } from 'react'
import { doCheckout } from '../api'

export default function Cart({ cart, removeFromCart, updateQty, clearCart }){
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const total = useMemo(()=> cart.reduce((s,i)=>s+i.price*i.qty,0), [cart])

  async function checkout(){
    setLoading(true)
    setMsg('')
    try{
      const res = await doCheckout({ items: cart, total })
      setMsg(res.message + ' Order: ' + res.orderId)
      clearCart()
    }catch(e){ setMsg('Checkout failed') }
    setLoading(false)
  }

  if(cart.length===0) return <div className="cart-empty">Your cart is empty</div>

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.map(it => (
          <div className="cart-item" key={it.id}>
            <img src={it.image} alt={it.title} />
            <div className="meta">
              <strong>{it.title}</strong>
              <div>₹{it.price.toFixed(2)}</div>
              <div className="qty">
                <button onClick={()=>updateQty(it.id, Math.max(1, it.qty-1))}>-</button>
                <span>{it.qty}</span>
                <button onClick={()=>updateQty(it.id, it.qty+1)}>+</button>
              </div>
            </div>
            <button className="btn ghost" onClick={()=>removeFromCart(it.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ₹{total.toFixed(2)}</h3>
        <button className="btn" onClick={checkout} disabled={loading}>{loading? 'Processing...' : 'Checkout (Simulate Payment)'}</button>
        {msg && <p className="muted">{msg}</p>}
      </div>
    </div>
  )
}

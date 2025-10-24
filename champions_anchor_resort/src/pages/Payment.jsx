
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Payment(){
  const loc = useLocation();
  const navigate = useNavigate();
  const booking = loc.state?.booking || null;
  const amount = loc.state?.amount || 0;

  async function handlePay(e){
    e.preventDefault();
    const res = await fetch('/api/create-checkout-session', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ amountUSD: amount, bookingId: 'TEMP123' })
    });
    const data = await res.json();
    if(data.url) window.location.href = data.url;
    else alert('Payment setup failed (see console).');
  }

  if(!booking){
    return (
      <div style={{padding:40}}>
        <h2>No booking data provided</h2>
        <button onClick={()=>navigate('/booking')}>Go to Booking</button>
      </div>
    )
  }

  return (
    <div style={{padding:40}}>
      <h1>Payment</h1>
      <p>Amount to pay: <strong>${amount}</strong></p>
      <button onClick={handlePay} style={{background:'#0b74d1',color:'#fff',padding:'10px 16px',borderRadius:6}}>Pay with Card (Stripe)</button>
      <div style={{marginTop:12}}>
        <p>Or choose Cash on Arrival for Egyptian guests.</p>
      </div>
    </div>
  )
}

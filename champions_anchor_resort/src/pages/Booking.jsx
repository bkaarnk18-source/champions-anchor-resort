
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ROOM_TYPES = [
  { id: 'standard', name: 'Standard Room', price: 120, img: '/assets/room.jpg', desc: 'Comfortable room for 1-2 guests.' },
  { id: 'deluxe', name: 'Deluxe Sea View', price: 220, img: '/assets/room.jpg', desc: 'Sea view, balcony, breakfast included.' },
  { id: 'suite', name: 'Sports Suite', price: 350, img: '/assets/room.jpg', desc: 'Suite with gym access and private lounge.' },
];

export default function Booking(){
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', phone:'', checkIn:'', checkOut:'', guests:2, room:'standard', transfer:'none' });
  const [tempConfirmed, setTempConfirmed] = useState(false);
  const [total, setTotal] = useState(0);

  function onChange(e){
    const {name, value} = e.target;
    setForm(s=>({...s,[name]:value}));
  }

  function calcTotal(){
    if(!form.checkIn || !form.checkOut) return 0;
    const d1 = new Date(form.checkIn);
    const d2 = new Date(form.checkOut);
    const nights = Math.max(1, Math.round((d2-d1)/(1000*60*60*24)));
    const room = ROOM_TYPES.find(r=>r.id===form.room);
    let amount = nights * (room ? room.price : 0);
    if(form.transfer === 'transfer') amount += 50;
    if(form.transfer === 'day') amount += 120;
    setTotal(amount);
    return amount;
  }

  function handleTempConfirm(e){
    e.preventDefault();
    const amt = calcTotal();
    if(amt === 0) { alert('Please select valid dates'); return; }
    setTempConfirmed(true);
  }

  function proceedToPayment(){
    navigate('/payment', { state: { booking: form, amount: total } });
  }

  return (
    <div className="container" style={{padding:'40px 18px'}}>
      <h1>Booking — Champions' Anchor Resort</h1>
      {!tempConfirmed ? (
        <form onSubmit={handleTempConfirm} className="booking-form" style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:20}}>
          <div>
            <label>Name</label><br/>
            <input name="name" value={form.name} onChange={onChange} required /><br/>
            <label>Email</label><br/>
            <input name="email" value={form.email} onChange={onChange} type="email" required /><br/>
            <label>Phone</label><br/>
            <input name="phone" value={form.phone} onChange={onChange} /><br/>
            <label>Check-in</label><br/>
            <input name="checkIn" value={form.checkIn} onChange={onChange} type="date" /><br/>
            <label>Check-out</label><br/>
            <input name="checkOut" value={form.checkOut} onChange={onChange} type="date" /><br/>
            <label>Guests</label><br/>
            <input name="guests" value={form.guests} onChange={onChange} type="number" min="1" /><br/>
            <label>Room Type</label><br/>
            <select name="room" value={form.room} onChange={onChange}>
              {ROOM_TYPES.map(r=> <option key={r.id} value={r.id}>{r.name} — ${r.price}/night</option>)}
            </select><br/>
            <label>Transfer</label><br/>
            <select name="transfer" value={form.transfer} onChange={onChange}>
              <option value="none">No transfer</option>
              <option value="transfer">Airport transfer</option>
              <option value="day">Full day rental</option>
            </select><br/>
            <button style={{marginTop:12}} type="submit">Confirm & Proceed</button>
          </div>

          <aside style={{background:'#f7fafc',padding:16,borderRadius:8}}>
            <h3>Room preview</h3>
            <div style={{display:'flex',gap:12,alignItems:'center'}}>
              <img src={ROOM_TYPES.find(r=>r.id===form.room).img} alt="" style={{width:100,height:70,objectFit:'cover',borderRadius:6}} />
              <div>
                <strong>{ROOM_TYPES.find(r=>r.id===form.room).name}</strong>
                <div style={{fontSize:13,color:'#666'}}>{ROOM_TYPES.find(r=>r.id===form.room).desc}</div>
                <div style={{marginTop:6,fontWeight:700}}>${ROOM_TYPES.find(r=>r.id===form.room).price}/night</div>
              </div>
            </div>

            <div style={{marginTop:14}}>
              <button type="button" onClick={calcTotal}>Calculate Price</button>
              <div style={{marginTop:8}}>Estimated total: <strong>${total}</strong></div>
            </div>
          </aside>
        </form>
      ) : (
        <div style={{background:'#fff',padding:20,borderRadius:8,boxShadow:'0 8px 30px rgba(0,0,0,0.06)',maxWidth:680,margin:'20px auto',textAlign:'center'}}>
          <h2>Temporary Booking Saved</h2>
          <p>Your booking is temporarily saved. Please proceed to payment to confirm.</p>
          <div style={{marginTop:18,display:'flex',gap:10,justifyContent:'center'}}>
            <button onClick={()=>setTempConfirmed(false)}>Edit</button>
            <button onClick={proceedToPayment} style={{background:'#0b74d1',color:'#fff',padding:'8px 14px',borderRadius:6}}>Proceed to Payment</button>
          </div>
        </div>
      )}
    </div>
  )
}

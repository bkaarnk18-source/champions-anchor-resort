
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Booking from './pages/Booking'
import Payment from './pages/Payment'

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/booking' element={<Booking/>} />
      <Route path='/payment' element={<Payment/>} />
    </Routes>
  )
}

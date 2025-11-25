import React, { useState } from 'react'
import { Check, Calendar, Clock, Users, CheckCircle } from 'lucide-react'

export default function Hero() {
  const [form, setForm] = useState({ name: '', date: '', time: '', guests: '2 guests' })
  const [status, setStatus] = useState(null)

  async function submitReservation(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('http://localhost:3001/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, date: form.date, time: form.time, guests: form.guests })
      })
      const json = await res.json()
      if (res.ok) setStatus('ok')
      else setStatus(json.error || 'error')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
  <section className="relative">
      {/* Background image + overlay to emulate the screenshot */}
      <div className="min-h-[80vh] bg-cover bg-center flex items-center" style={{ backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/031/548/855/non_2x/moroccan-riad-s-dining-area-with-a-beautifully-set-table-adorned-with-moroccan-ceramics-and-traditional-tableware-presenting-an-elegant-and-culturally-rich-dining-experience-generative-ai-photo.jpeg')" }}>
  {/* Reduced overlay to make the hero brighter; pointer-events-none so overlapping booking card remains interactive */}
  <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
        <div className="relative w-full">
          <div className="max-w-5xl mx-auto px-6 md:px-12 text-center text-white">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">Welcome to Dar Marrakech</h1>
            <p className="mt-4 text-lg md:text-xl text-white/95 max-w-2xl mx-auto">Experience authentic Moroccan cuisine in an elegant setting</p>
            <div className="mt-8">
              <a href="#book" className="inline-block px-6 md:px-8 py-3 rounded-full bg-[#d6336c] text-white font-semibold shadow-md hover:opacity-95">Book a Table</a>
            </div>
          </div>
        </div>
      </div>

      {/* Below hero: dishes and booking */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-28 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-semibold text-center">Our Restaurant</h2>
          <p className="mt-3 text-center text-slate-600 max-w-2xl mx-auto">We bring you authentic Moroccan flavors in a warm, elegant setting. Our chefs craft each dish with passion and the finest ingredients.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="overflow-hidden rounded-xl">
                <img src="https://th.bing.com/th/id/OIP.uEuM-wcK24xmMtEPRVhBJwHaE7?w=297&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Tagine" className="w-full h-40 object-cover" />
              </div>
              <h4 className="mt-3 font-medium">Traditional Tagine</h4>
              <p className="text-sm text-slate-500 mt-1">Slow-cooked with preserved lemon & olives.</p>
            </div>

            <div className="text-center">
              <div className="overflow-hidden rounded-xl">
                <img src="https://th.bing.com/th/id/OIP.t_JhMruaB5jNz0iOf6DqAwHaE9?w=290&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Pastilla" className="w-full h-40 object-cover" />
              </div>
              <h4 className="mt-3 font-medium">Pastilla</h4>
              <p className="text-sm text-slate-500 mt-1">Sweet & savory pastry with spiced filling.</p>
            </div>

            <div className="text-center">
              <div className="overflow-hidden rounded-xl">
                <img src="https://th.bing.com/th/id/OIP.o1U1JQIi9Ud7IZhOrtZU8AHaFH?w=241&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Couscous" className="w-full h-40 object-cover" />
              </div>
              <h4 className="mt-3 font-medium">Couscous Royale</h4>
              <p className="text-sm text-slate-500 mt-1">Steamed semolina with vegetables and lamb.</p>
            </div>
          </div>
        </div>

        <div id="book" className="bg-white rounded-2xl p-6 lg:p-8 shadow-2xl">
          <h3 className="text-xl font-semibold">Reserve a table</h3>
          <p className="text-sm text-slate-500 mt-1">Fill the form and we'll hold a table for you. Confirmation is sent immediately.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <form onSubmit={submitReservation} className="space-y-3 md:col-span-1">
              <label className="block text-sm text-slate-600">Full name</label>
              <div className="flex items-center gap-2">
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="flex-1 px-3 py-2 border rounded-md" type="text" placeholder="Your name" />
              </div>

              <label className="block text-sm text-slate-600">Date</label>
              <div className="flex items-center gap-2">
                <Calendar aria-hidden="true" className="text-slate-400" />
                <input required value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="flex-1 px-3 py-2 border rounded-md" type="date" />
              </div>

              <label className="block text-sm text-slate-600">Time</label>
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="text-slate-400" />
                <input required value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="flex-1 px-3 py-2 border rounded-md" type="time" />
              </div>

              <label className="block text-sm text-slate-600">Guests</label>
              <div className="flex items-center gap-2">
                <Users aria-hidden="true" className="text-slate-400" />
                <select value={form.guests} onChange={e => setForm(f => ({ ...f, guests: e.target.value }))} className="flex-1 px-3 py-2 border rounded-md">
                  <option>1 guest</option>
                  <option>2 guests</option>
                  <option>3 guests</option>
                  <option>4+ guests</option>
                </select>
              </div>

              <div className="pt-2">
                <button disabled={status === 'loading' || status === 'ok'} type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#b91c6b] text-white rounded-md hover:opacity-95 disabled:opacity-60">
                  {status === 'loading' ? 'Sending…' : 'Request Reservation'}
                </button>
              </div>
            </form>

            <div className="md:col-span-1 bg-amber-50 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <h4 className="font-medium">Quick info</h4>
                <p className="text-sm text-slate-600 mt-2">Open daily · 12:00 — 23:00</p>
                <p className="text-sm text-slate-600 mt-1">Phone: <a href="tel:+212600000000" aria-label="Call Dar Marrakech" title="Call Dar Marrakech" className="text-amber-700">+212 600 000 000</a></p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><Check aria-hidden="true" className="text-amber-600"/> Fresh ingredients daily</li>
                  <li className="flex items-center gap-2"><Check aria-hidden="true" className="text-amber-600"/> Vegetarian options</li>
                  <li className="flex items-center gap-2"><Check aria-hidden="true" className="text-amber-600"/> Private dining available</li>
                </ul>
              </div>

              <div>
                {status === 'ok' && (
                  <div className="mt-4 flex items-center gap-3 text-emerald-600">
                    <CheckCircle />
                    <div>
                      <div className="font-medium">Reservation received</div>
                      <div className="text-sm text-slate-600">We'll contact you to confirm.</div>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="mt-4 text-red-600">There was an error submitting. Please try again later.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo grid using Unsplash queries for photorealistic dishes */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <img className="w-full h-56 object-cover rounded-xl shadow-sm" src="https://th.bing.com/th/id/OIP.uEuM-wcK24xmMtEPRVhBJwHaE7?w=297&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Tagine" />
        <img className="w-full h-56 object-cover rounded-xl shadow-sm" src="https://th.bing.com/th/id/OIP.o1U1JQIi9Ud7IZhOrtZU8AHaFH?w=241&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Couscous" />
        <img className="w-full h-56 object-cover rounded-xl shadow-sm" src="https://th.bing.com/th/id/OIP.t_JhMruaB5jNz0iOf6DqAwHaE9?w=290&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Pastilla" />
        <img className="w-full h-56 object-cover rounded-xl shadow-sm" src="https://th.bing.com/th/id/OIP.Oi68MHqr_ZOG0AuWRBDPZQHaFS?w=277&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Mint Tea" />
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="mt-16 bg-slate-50 text-slate-700">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="md:w-1/3">
            <div className="flex items-center gap-3">
              <img src="/src/assets/logo.png" alt="RAJA logo" className="w-12 h-12 rounded-full object-cover shadow-sm" onError={(e)=>{e.target.style.display='none'}} />
              <div>
                <div className="font-semibold text-lg">RAJA</div>
                <div className="text-sm text-slate-500">Authentic Moroccan cuisine</div>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-600 space-y-3">
              <div>
                <div className="font-medium text-slate-800">Opening hours</div>
                <div className="mt-1">Daily • 12:00 — 23:00</div>
              </div>

              <div>
                <div className="font-medium text-slate-800">Address</div>
                <div className="mt-1">12 Medina Rd, Marrakech, Morocco</div>
              </div>

              <div>
                <div className="font-medium text-slate-800">Contact</div>
                <div className="mt-1"><a href="tel:+212600000000" className="text-amber-700 hover:underline">+212 600 000 000</a></div>
              </div>
            </div>
          </div>

          <div className="md:w-1/3 grid grid-cols-2 gap-6">
            <div>
              <h6 className="font-semibold text-slate-800">Menu</h6>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#menu" className="hover:text-slate-900">Our Menu</a></li>
                <li><a href="#specials" className="hover:text-slate-900">Today's Specials</a></li>
                <li><a href="#drinks" className="hover:text-slate-900">Drinks</a></li>
                <li><a href="#catering" className="hover:text-slate-900">Catering</a></li>
              </ul>
            </div>

            <div>
              <h6 className="font-semibold text-slate-800">Reservations</h6>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#book" className="hover:text-slate-900">Book a table</a></li>
                <li><a href="#private" className="hover:text-slate-900">Private dining</a></li>
                <li><a href="#events" className="hover:text-slate-900">Events</a></li>
                <li><a href="#contact" className="hover:text-slate-900">Contact us</a></li>
              </ul>
            </div>
          </div>

          <div className="md:w-1/3">
            <h6 className="font-semibold text-slate-800">Newsletter</h6>
            <p className="mt-3 text-sm text-slate-600">Get special offers and updates delivered to your inbox.</p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" className="flex-1 px-3 py-2 border rounded-md text-sm bg-white" />
              <button type="submit" className="px-4 py-2 bg-[#b91c6b] text-white rounded-md text-sm">Subscribe</button>
            </form>
            {subscribed && <div className="mt-3 text-emerald-600 text-sm">Thanks — you're subscribed.</div>}

            <div className="mt-6 flex items-center gap-4 text-slate-600">
              <a href="#" aria-label="facebook" title="Facebook" className="hover:text-slate-900"><Facebook /></a>
              <a href="#" aria-label="instagram" title="Instagram" className="hover:text-slate-900"><Instagram /></a>
              <a href="#" aria-label="twitter" title="Twitter" className="hover:text-slate-900"><Twitter /></a>
              <a href="#" aria-label="youtube" title="YouTube" className="hover:text-slate-900"><Youtube /></a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 flex items-center justify-between text-sm text-slate-500">
          <div>© 2025 RAJA. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}

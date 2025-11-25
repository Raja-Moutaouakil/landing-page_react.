import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <Navbar />
      <main className="px-6 md:px-12 lg:px-24">
        <Hero />
      </main>
      <Footer />
    </div>
  )
}

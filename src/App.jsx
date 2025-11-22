import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Expertise from './components/Expertise'
import Solutions from './components/Solutions'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <Solutions />
        <Contact />
      </main>
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Logistics Company. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

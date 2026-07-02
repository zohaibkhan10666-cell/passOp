import { useState } from 'react'
import Navbar from './components/navbar'
import Manager from './components/manager'
import Footer from './components/footer'
import './App.css'

function App() {

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-green-50 bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]">
        <Manager />
      </div>
      <Footer />
      
    </>
  )
}

export default App

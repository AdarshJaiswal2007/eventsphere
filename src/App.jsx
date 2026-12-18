import React from 'react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import NotFound from './pages/NotFound'
import { House } from 'lucide-react'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<h1>Home</h1>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
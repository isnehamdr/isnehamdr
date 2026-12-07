import { useState } from 'react'

import './App.css'
import HomePage from './pages/HomePage'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <BackToTop/>
     <HomePage/>
     <Footer/>
    </>
  )
}

export default App

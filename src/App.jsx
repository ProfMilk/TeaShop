import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './componenets/navbar.jsx'
import Footer from './componenets/Footer.jsx'

import Mission from './pages/Mission.jsx'
import Teas from './pages/Teas.jsx'
import Locations from './pages/Locations.jsx'
import {BrowserRouter,Routes,Route} from 'react-router-dom'

function App() {

  return (
    <>
    
    <BrowserRouter>
    
    <Navbar/>
    
   <Routes>
        <Route path="/" element={<Mission />} />
        <Route path="/Teas" element={<Teas/>} />
        <Route path="/Locations" element={<Locations/>} />
      </Routes>
    <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App

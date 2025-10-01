import { useState } from 'react'
import './App.css'
import NavBar1 from './component/NavBar'
import Home from './component/Home'
import Login from './component/Login'
import { Route, Routes } from 'react-router-dom'
import Footer from './component/Footer'
import Menu from './component/Menu'
import Booking from './component/Booking'
import Contact from './component/Contact'
import ProtectedRout from './component/ProtectedRout'
import Register from './component/Register'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar1 />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='' element={<ProtectedRout />}>
          <Route path='/menu' element={<Menu />} />
          <Route path='/book-table' element={<Booking />} />
        </Route>
        <Route path='/contact' element={<Contact />} />


        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

      </Routes >
      <Footer />
    </>
  )
}

export default App

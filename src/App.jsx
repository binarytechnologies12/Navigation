import React from 'react'


import './App.css'
import { Routes,Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Nav from './components/Nav'
import Footer from './components/Footer'


function App() {
 

  return (
    <>

<Nav/>


<Routes>

  <Route path='/' element={<Home/>}></Route>
  <Route path='/about' element={<About/>}></Route>
  <Route path='/contact' element={<Contact/>}></Route>
</Routes>
<Footer/>
     
    </>
  )
}

export default App

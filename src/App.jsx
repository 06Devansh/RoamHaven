import React from 'react'
// import './App.css'
import './index.css'
import Nav from './components/Nav/Nav'
// import Home from './components/Home/Home'
// import Login from './Components/Login/Login'
// import Signup from './Components/Signup/Signup'
import { Outlet } from 'react-router-dom'
// import Houses from './Components/Houses/Houses'
// import Listing from './Components/Listing/Listing'
import Footer from './Components/Footer/Footer'
function App() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}

export default App






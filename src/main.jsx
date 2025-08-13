import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from 'react-router-dom'
import App from './App.jsx'
import Home from './components/Home/Home.jsx'
import Login from './Components/Login/Login.jsx'
import Signup from './Components/Signup/Signup.jsx'
import Houses from './Components/Houses/Houses.jsx'
import FarmHouse from './Components/FarmHouses/FarmHouse.jsx'
import PoolHouse from './Components/PoolHouse/PoolHouse.jsx'
import Rooms from './Components/Rooms/Rooms.jsx'
import TentHouse from './Components/TentHouse/TentHouse.jsx' 
import Store from './Components/Store/Store.jsx' 
import Cabins from './Components/Cabins/Cabins.jsx'
import ForestHouse from './Components/ForestHouse/ForestHouse.jsx'
import Listing from './Components/Listing/Listing.jsx'
import Contact from './Components/Contactus/Contact.jsx'
import Usercontext from './Context/Usercontext.jsx'
const router = createBrowserRouter(createRoutesFromElements(
  <Route path='/' element={<App />}>
    <Route path = '' element={<Home />} />
    <Route path='/Login' element={<Login />} />
    <Route path='/Signup' element={<Signup />} />
    <Route path='/Houses' element={<Houses />} />
    <Route path='/FarmHouses' element={<FarmHouse />} />
    <Route path='/PoolHouses' element={<PoolHouse />} />
    <Route path='/Rooms' element={<Rooms />} />
    <Route path='/TentHouse' element={<TentHouse />} />
    <Route path='/Cabins' element={<Cabins />} />
    <Route path='/Store' element={<Store />} />
    <Route path='/ForestHouse' element={<ForestHouse />} />
    <Route path='/Listing' element={<Listing />} />
    <Route path='/Contact' element={<Contact />} />
  </Route>
))
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Usercontext>
      <RouterProvider router = {router}/>
    </Usercontext>
  </StrictMode>,
)

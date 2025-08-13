import React from 'react'
import './Nav.css'
import { NavLink } from "react-router-dom";
import { Link } from 'react-router-dom';
import logo from '../../assets/p.png' // Adjust the path as necessary
import { CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoSearch } from "react-icons/io5";
import { MdOutlineWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { PiFarm } from "react-icons/pi";
import { MdOutlinePool } from "react-icons/md";
import { LuTentTree } from "react-icons/lu";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { FaTreeCity } from "react-icons/fa6";
function Nav() {
  let [isOpen, setIsOpen] =React.useState(false)
  return (
    <div id = 'Nav'>
      {isOpen?<div className="hamburger">
        <Link to={"/Login"}><div className='ham1'>Login</div></Link>
        <Link to={"/Signup"}><div className='ham1'>Sign Up</div></Link>
        <Link to={"/Listing"}><div className='ham1'>List your home</div></Link>
        <Link to={"/Contact"}><div className='ham1'>Help center</div></Link>
        
      </div>:<div></div>}
        <div className= "nav1">
          <Link to={""}><div className="logo">
            <img src={logo} alt="" width="50px" height="50px" />
            <h1>Roam Haven</h1>
          </div></Link>
          <div className="search">
            <input type="text" placeholder="Search Destination" />
            <button><span>Search</span> <IoSearch /></button> 
          </div>
          <div className="ham">
            <Link to={"/Listing"}><button id = 'btn1'>List your Home</button></Link>
            <button id = 'btn2'onClick={()=>{setIsOpen(!isOpen)
              }}>
              <GiHamburgerMenu id = 'svg1' />
              <IoSearch id='svg2' />
            </button>
          </div>  
        </div>
        <div className= "nav2">
          <NavLink to={""}><div className='svg11'><MdOutlineWhatshot /><h3>Trending</h3></div></NavLink>
          <NavLink to={"/Houses"}><div className='svg11'><GiFamilyHouse /><h3>Houses</h3></div></NavLink>
          <NavLink to={"Rooms"}><div className='svg11'><MdBedroomParent /><h3>Rooms</h3></div></NavLink>
          <NavLink to={"/FarmHouses"}><div className='svg11'><PiFarm /><h3>Farm Houses</h3></div></NavLink>
          <NavLink to={"/PoolHouses"}><div className='svg11'><MdOutlinePool /><h3>Pool Houses</h3></div></NavLink>
          <NavLink to={"/TentHouse"}><div className='svg11'><LuTentTree /><h3>Tent Houses</h3></div></NavLink>
          <NavLink to={"/Cabins"}><div className='svg11'><GiWoodCabin /><h3>Cabins</h3></div></NavLink>
          <NavLink to={"/Store"}><div className='svg11'><SiHomeassistantcommunitystore /><h3>Shops</h3></div></NavLink>
          <NavLink to={"/ForestHouse"}><div className='svg11'><FaTreeCity /><h3>Forest Houses</h3></div></NavLink>

        </div> 
    </div>
  )
}

export default Nav

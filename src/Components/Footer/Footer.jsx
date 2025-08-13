import React from 'react'
import"./Footer.css"
import { Link } from 'react-router-dom'
function Footer() {
  return (
    <div id="footer">
      <div className='footertop'>
        <div className='box'>
            <span id='contact1'>Contact Us</span>
            <span>+910000000000</span>
            <span>abc123456@gmail.com</span>
            <span>RoamHaven, 123 Street,India</span>
        </div>
        <div className='box'>
            <span id='services'>Our Services</span>
            <span>Home</span>
            <span>Add Listing</span>
            <span>Rent</span>
        </div>
        <div className='box'>
            <span id='Quick'>Quick Links</span>
            <span>About Us</span>
            <span>Contact</span>
            <span>FAQ</span>
        </div>
        <div className='box'>
            <span id='logo'>RoamHaven</span>
            <Link to={"/Contact"}><button>Contact Us</button></Link>
        </div>
      </div>
      <div className='footerbottom'>
        <span>© 2023 RoamHaven. All rights reserved</span>
        <span>Privacy Policy</span>
      </div>
    </div>
  )
}

export default Footer

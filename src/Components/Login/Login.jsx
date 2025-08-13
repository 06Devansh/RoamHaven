import React from 'react'
import "./Login.css"
import { MdLogin } from "react-icons/md";

function Login() {
  return (
    <div id='login' 
    onSubmit={(e) => {
        alert("Login Successfully!")
      }}>
      <form action="">
        <span id='logintitle'>Login Page</span>
        <div className='list'>
          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" required />
        </div>
        <div className='list'>
          <label htmlFor="pass">Password</label>
          <input type="password" name="pass" id="pass" required />
        </div>
        <button id="loginbtn" type="submit">Login<MdLogin /></button>
      </form>
    </div>
  )
}

export default Login


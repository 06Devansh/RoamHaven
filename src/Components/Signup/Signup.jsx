import React, { useState } from 'react'
import './Signup.css'
import { IoPersonAddSharp } from "react-icons/io5";

function Signup() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div id="signup"
      onSubmit={(e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
          alert("Passwords do not match!");
          return;
        }
        alert("Signed Up Successfully");
      }}>
      <form action="">
        <span id='signuptitle'>Sign Up Page</span>
        <div className='list'>
          <label htmlFor="name">UserName</label>
          <input type="text" id="name" required />
        </div>
        <div className='list'>
          <label htmlFor="email">Email</label>
          <input type="email" name="" id="email" required />
        </div>
        <div className='list'>
          <label htmlFor="pass1">Password</label>
          <input
            type="password"
            name=""
            id="pass1"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className='list'>
          <label htmlFor="conpass1">Confirm Password</label>
          <input
            type="password"
            name=""
            id="conpass1"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <button id="signupbtn">Sign Up <IoPersonAddSharp /></button>
      </form>
    </div>
  )
}

export default Signup;

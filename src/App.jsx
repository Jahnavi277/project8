import './App.css'
import React, { useState } from 'react'

export default function App() {
  const IMGURL = import.meta.env.BASE_URL
  const [isLoginView, setIsLoginView] = useState(true)
  const [showPassword, setShowPassword] = useState(false)

  function switchView() {
    setIsLoginView(isLoginView === true ? false : true)
  }

  function togglePwd() {
    setShowPassword(prev => !prev)
  }

  return (
    <div className='app'>
      {isLoginView === true && (
        <div className='login-container'>
          <h2>Sign in with email</h2>

          <div className='input-group'>
            <img className="icon" src={IMGURL + "img.jpg"} alt="email" />
            <input type='email' placeholder='Enter your Email' required />
          </div>

          <div className='input-group'>
            <img className="icon" src={IMGURL + "img2.jpg"} alt="lock" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter a valid password"
              required
            />
            <img
              className="right-icon"
              src={IMGURL + "img3.jpg"}
              alt="toggle"
              onClick={togglePwd}
            />
          </div>

          <p>
            Don't have an account?
            <label onClick={switchView}>Sign up</label>
          </p>

          <button>Sign in</button>
        </div>
      )}

      {isLoginView === false && (
        <div className='signup-container'>
          <h2>Register for a new account</h2>

          <div className="input-group">
            <img className="left-icon" src={IMGURL + "img4.jpg"} alt="" />
            <input type="text" placeholder='Full Name' />
          </div>

          <div className="input-group">
            <img className="left-icon" src={IMGURL + "img4.jpg"} alt="" />
            <input type="text" placeholder='Last Name' />
          </div>

          <div className="input-group">
            <img className="left-icon" src={IMGURL + "img5.jpg"} alt="" />
            <input type="text" placeholder='Phone Number' />
          </div>

          <div className="input-group">
            <img className="left-icon" src={IMGURL + "img6.jpg"} alt="" />
            <input type="password" placeholder='Password' />
          </div>

          <p>
            If you have an account
            <label onClick={switchView}>Sign In</label>
          </p>
        </div>
      )}
    </div>
  )
}

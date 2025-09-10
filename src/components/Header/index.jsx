import React from 'react'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import { BiLogOut } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';

import './index.css'

function Header() {
  const navigate = useNavigate()
  const handleimg = ()=>{
    navigate("/home")
  }
const LogOut = ()=>{
  navigate("/")
}
  return (
    <>
    <nav className='navbar'>
      <img onClick={handleimg} className='navbar-img' src='https://res.cloudinary.com/dquu2hthg/image/upload/v1752314384/Logo_2_qlvasi.svg' alt='img'/>
      <div className='navbar-items-container'>
          <Link className="navbar-items" to='/home'>Home</Link> 
          <Link className="navbar-items" to='/cart'>Cart</Link>
          <div className="logoutbtn" onClick={LogOut}><BiLogOut />LogOut</div>
    
      </div>
    </nav>
    </>
  )
}

export default Header

import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <div className='logo'>🎥 Video Summarizer</div>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <button>Sign up</button>
        </ul>
        
    </nav>
  )
}

export default Navbar
import React from 'react'
import { Link } from 'react-router'

function Nav() {
  return (
    <div className="flex items-center justify-center bg-amber-950 text-white gap-2 text-xl  ">
    <Link to="/">Home</Link>
    <Link to="about">About</Link>
    <Link to="contact">Contact</Link>


    </div>
  )
}

export default Nav
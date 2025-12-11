import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='py-3 flex justify-around items-center'>
        <h1 className='text-3xl font-extrabold'>logo</h1>
        <nav>
            <ol className='flex gap-3.5'>
                <li><Link to="/">Home</Link></li>
                 <li><Link to="about">About</Link></li>

                
            </ol>
        </nav>
        <button className='bg-black text-white p-2 cursor-pointer rounded-md'>dark  mode</button>
      
    </div>
  )
}

export default Header

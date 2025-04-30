import React from 'react'
import { Link } from 'react-router-dom'

const Slidebar = () => {
  return (
    <section className='bg-black w-[40vh] h-screen'>

        <div>Slidebar</div>

        <div className="flex flex-col items-center gap-4">
            <Link to='/home' className='text-white'>Home</Link>
            <Link to='/explore' className='text-white'>Explore</Link>
            <Link to='/reel' className='text-white'>Reels</Link>            
            <Link to='/messages' className='text-white'>Messages</Link>
            <Link to='/notifications' className='text-white'>Notifications</Link>
            <Link to='/profile' className='text-white'>Profile</Link>
        </div>
    </section>
  )
}

export default Slidebar
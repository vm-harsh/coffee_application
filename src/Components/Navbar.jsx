import React from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import {motion} from 'motion/react';

const Navbar = (props) => {
  return (
    <nav className='absolute top-0 left-0 pt-10 text-white z-20 w-full'>
        <div className="container">
            <div className='flex justify-between items-center'>
                {/* logo section */}
                <motion.h1
                    initial={{opacity:0, y:-100}} 
                    animate={{opacity:1, y:0}} 
                    transition={{type:"spring",stiffness:100,damping:10,delay:0.2}} 
                    className='uppercase text-2xl font-semibold'
                >
                    <span className='text-primary'>Coders</span> Cafe.
                </motion.h1>
                {/* Hamburger Menu section */}
                <motion.div  
                    initial={{opacity:0, y:-100}} 
                    animate={{opacity:1, y:0}} 
                    transition={{type:"spring",stiffness:100,damping:10,delay:0.2}} 
                    onClick={()=> props.setSideBar(!props.sideBar)}>
                    <GiHamburgerMenu  className='text-3xl cursor-pointer'/>
                </motion.div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar
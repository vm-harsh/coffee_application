import React, { useState } from 'react'
import BgImage from '../assets/bg-slate.png';
import BlackCoffee from '../assets/black.png'
import Navbar from './Navbar';
import { motion } from "motion/react";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const bgImage = {
  backgroundImage: `url(${BgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat:"no-repeat"
};

const Hero = () => {

  const [sideBar, setSideBar] = useState(false);

  return (
    <main style={bgImage}>
        <section className='relative min-h-[750px] w-full md:h-screen'>
            <div className="container">
                {/* Navbar Section */}
                <Navbar sideBar={sideBar} setSideBar={setSideBar}/>
                {/* Hero Section */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]'>
                  {/* text content section */}
                  <div className='text-lightOrange mt-25 md:mt-0 p-4 space-y-28'>
                    <motion.h1 
                      initial={{opacity:0, y:-100}} 
                      whileInView={{opacity:1, y:0}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:1}}
                      className='text-7xl font-bold leading-tight ml-14'
                    >Blvck Tumbler
                    </motion.h1>
                    <motion.div 
                      initial={{opacity:0, y:100}} 
                      whileInView={{opacity:1, y:0}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:1.2}}                    
                      className='relative'>
                      <div className='relative z-10 space-y-4'>
                        <h1 className='text-2xl'>Coffee Crafted for Every Moment,</h1>
                        <h1 className='text-sm opacity-55 leading-loose'>We brew rich, aromatic coffee using carefully selected beans and fresh ingredients. Whether you're starting your morning or taking a break, every cup is made to inspire.</h1>
                      </div>
                      <div className='absolute w-[250px] h-[190px] -top-6 -left-10 bg-gray-700/25'></div>
                    </motion.div>
                  </div>
                  {/* Hero image section */}
                  <div className='relative'>
                    <motion.img
                    initial={{opacity:0, scale:0}} 
                      whileInView={{opacity:1, scale:1}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:0.4}} 
                    src={BlackCoffee}
                    alt="black-coffee"
                    className='relative z-40 h-100 md:h-178 img-shadow'
                    />
                    {/* orange right circle */}
                    <motion.div
                    initial={{opacity:0, y:100}} 
                      whileInView={{opacity:1, y:0}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:0.8}}
                    className='h-[180px] w-[180px] absolute top-24 -right-16 border-primary border-12 rounded-full z-10'></motion.div>
                    {/* big text section */}
                    <motion.div 
                    initial={{opacity:0, x:-100}} 
                      whileInView={{opacity:1, x:0}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:0.8}}
                    className='absolute -top-20 left-50 z-[1]'>
                      <h1 className='text-[140px] scale-150 font-bold text-darkGray/40 leading-none'>Blvck Tumbler</h1>
                    </motion.div>
                    
                  </div>
                  {/* third div section */}
                   <motion.div
                   initial={{opacity:0, y:100}} 
                      whileInView={{opacity:1, y:0}} 
                      transition={{type:"spring",stiffness:100,damping:10,delay:1.2}}
                   className='text-lightOrange mt-25 md:mt-0 p-4 space-y-28'>
                    <h1 className='opacity-0 text-7xl font-bold leading-tight ml-14'>Blvck Tumbler</h1>
                    <div className='relative'>
                      <div className='relative z-10 space-y-4'>
                        <h1 className='text-2xl'>Designed for Coffee Lovers,</h1>
                        <h1 className='text-sm opacity-55 leading-loose'>Minimal design meets bold flavor. Enjoy handcrafted coffee, signature drinks, and a cozy atmosphere where every sip feels special.</h1>
                      </div>
                      <div className='absolute w-[250px] h-[190px] -top-6 -right-10 bg-darkGray/50'></div>
                    </div>
                  </motion.div>
                </div>
            </div>

            {/* SideBar Menu Section */}
            {sideBar && <motion.div 
            initial={{x:"100%"}}
            whileInView={{x:0}}
            transition={{duration:0.2}}
            className='absolute top-0 right-0 w-35 h-full bg-gradient-to-b from-primary/80 to-primaryDark/80 backdrop-blur-sm z-10'>
              <div className='w-full h-full flex flex-col justify-center items-center'>
                <div className='gap-6 flex flex-col justify-center items-center text-white'>
                {/* Line */}
                  <div className='w-px h-[70px] bg-white'></div>
                  {/* social icons */}
                  <div className='inline-block p-2 rounded-full cursor-pointer border border-white'>
                    <FaFacebookF className='text-2xl' onClick={()=>window.open("https://www.instagram.com/harsh_verma_officials/", "_blank")}/>
                  </div>
                  <div className='inline-block p-2 rounded-full cursor-pointer border border-white'>
                    <FaTwitter className='text-2xl' onClick={()=>window.open("https://www.instagram.com/harsh_verma_officials/", "_blank")}/>
                  </div>
                  <div className='inline-block p-2 rounded-full cursor-pointer border border-white'>
                    <FaInstagram className='text-2xl' onClick={()=>window.open("https://www.instagram.com/harsh_verma_officials/", "_blank")}/>
                  </div>
                  <div className='w-px h-[70px] bg-white'></div>
                </div>
              </div>
            </motion.div>}
            
        </section>
    </main>
  )
}

export default Hero
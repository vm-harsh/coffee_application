import React from 'react';
import BannerImg from '../assets/coffee-cover.jpg';
import PlayStoreImg from '../assets/play_store.png';
import AppStoreImg from '../assets/app_store.png';
import {motion} from 'motion/react';

const BannerStyle = {
    backgroundImage: `url(${BannerImg})`,
    backgroundSize:"cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height:"100%",
    width:"100%"
};


const AppBanner = () => {
  return (
    <div className='container my-14'>
        <div style={BannerStyle} className='sm:min-h-[400px] sm:flex sm:justify-end sm:items-center rounded-xl'>
           <div>
                <div className='space-y-4 max-w-xl mx-auto'>
                    <motion.h1
                    initial={{opacity:0, y:100}}
                    whileInView={{opacity:1, y:0}}
                    transition={{
                        type:"spring",
                        stiffness:100,
                        damping:10,
                        delay:0.2
                    }} 
                    className='text-2xl text-center sm:text-4xl font-semibold'>Download the app</motion.h1>
                    <motion.p
                    initial={{opacity:0, y:100}}
                    whileInView={{opacity:1, y:0}}
                    transition={{
                        type:"spring",
                        stiffness:100,
                        damping:10,
                        delay:0.4
                    }}                     
                    className='text-center sm:px-20'>Browse our latest menu, customize your drinks, and skip the line. Fresh coffee is always just a tap away..</motion.p>
                    {/* images link */}
                    <motion.div
                    initial={{opacity:0, y:100}}
                    whileInView={{opacity:1, y:0}}
                    transition={{
                        type:"spring",
                        stiffness:100,
                        damping:10,
                        delay:0.6
                    }} 
                    className='flex justify-center items-center gap-4'>
                        <a 
                        href='#' 
                        className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'>
                            <img 
                            src={AppStoreImg} 
                            alt="app_store.png"                           
                            />
                        </a>
                        <a 
                        href='#' 
                        className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'>
                            <img 
                            src={PlayStoreImg} 
                            alt="app_store.png"
                            />
                        </a>
                    </motion.div>
                </div>
           </div>
        </div>
    </div>
  )
}

export default AppBanner
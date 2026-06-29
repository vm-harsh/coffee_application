import React from 'react'
import { motion } from "motion/react";
import Coffee1 from '../assets/black-coffee.png'
import Coffee2 from '../assets/hot-coffee.png'
import Coffee3 from '../assets/cold-coffee.png'
import { delay } from 'motion';

const Services = () => {

    const servicesData = [
        {
            id: 1,
            image: Coffee1,
            title: "Black Coffee",
            subtitle: "Rich, smooth, and perfectly brewed with premium roasted beans for a bold and satisfying taste.",
        },
        {
            id: 2,
            image: Coffee2,
            title: "Hot Coffee",
            subtitle: "Warm up with handcrafted coffee made fresh every day, delivering comfort in every single sip..",
        },
        {
            id: 3,
            image: Coffee3,
            title: "Cold Coffee",
            subtitle: "Cool, creamy, and refreshing with the perfect balance of coffee and sweetness for every mood.",
        }
        
    ]

    const cardVariants = {
        hidden: {opacity:0, y:20},
        visible: {opacity:1, y:0, transition: {
            type:"spring",
            stiffness:150,
            damping:10,
            ease:"easeInOut",
            delay:0.4
        }}
    };

    const containerVariants = {
        hidden: {opacity:1},
        visible: {opacity:1, transition:{
            delay:0.6,
            staggerChildren:0.4
        }}
    }
  return (
    <div className='container my-16 space-y-4'>
        {/* header section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1
            initial={{opacity:0,y:100}}
            whileInView={{opacity:1,y:0}}
            transition={{type:"spring", stiffness:150, damping:10, delay:0.2}}
            className='text-3xl font-bold text-lightGray'>
                Fresh and <span className='text-primary'>Tasty Coffee</span>
            </motion.h1>
            <motion.p
            initial={{opacity:0,scale:0.5}}
            whileInView={{opacity:1,scale:1}}
            transition={{type:"spring", stiffness:150, damping:10, delay:0.4}}
            className='text-sm opacity-50'>Enjoy freshly brewed coffee made from carefully selected beans. From bold espresso to refreshing cold brews, every cup is crafted for the perfect coffee experience.</motion.p>
        </div>
        {/* card section */}
        <motion.div 
        variants={containerVariants}
        initial={"hidden"} 
        whileInView={"visible"}
        viewport={{amount:0.8}} 
        className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
            {servicesData.map((service,key) => (
                <motion.div 
                variants={cardVariants} 
                initial={"hidden"}
                whileInView={"visible"}
                viewport={{amount:0.8}}
                className='text-center space-y-7 p-4'>
                    <img className='img-shadow2 max-w-[200px] mx-auto hover:scale-110 duration-300 cursor-pointer' src={service.image} alt='coffee_image'/>
                    <div className='space-y-2 leading-tight'>
                        <h1 className='text-2xl font-bold text-primary'>{service.title}</h1>
                        <p className='text-sm text-darkGray '>{service.subtitle}</p>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    </div>
  )
}

export default Services
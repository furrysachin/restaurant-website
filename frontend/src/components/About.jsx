import React from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'

const About = () => {
  return (
    <section className='about' id='about'>
      <div className='container'>
      <div className='banner'>
        <div className='top'>
        <h1 className='heading'>ABOUT US </h1>
        <p>The only thing we're serious about is food.</p>
        </div>
        <p className='mid'>Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis convallis tempus leo eu aenean sed diam urna tempor pulvinar vivamus fringilla lacus nec metus bibendum egestas iaculis massa nisl malesuada lacinia integer nunc posuere ut hendrerit.</p>
        <Link to= {"/"} >Explore Menu <span><HiOutlineArrowNarrowRight  /></span> </Link>
      </div>
         <div className='banner'>
             <img src='/about.png' alt='about'/>
         </div>
      </div>
    </section>
  )
}

export default About

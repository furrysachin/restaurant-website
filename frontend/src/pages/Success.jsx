import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'

const Success = () => {
  const [countdown, setCountdown] = useState(10)
  const navigate = useNavigate()

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          clearInterval(intervalId)
          navigate("/")
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalId)
  }, [navigate])

  return (
    <section className='notFound'>
      <div className='container'>
        <img src='/sandwish.png' alt='Success' />
        <h1>Redirecting to Home in {countdown} second...</h1>
        <Link to="/">Back to Home <HiOutlineArrowNarrowRight /></Link>
      </div>
    </section>
  )
}

export default Success
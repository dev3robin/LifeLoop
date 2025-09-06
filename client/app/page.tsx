'use client'
import React, { useState } from 'react'
import WithOutLogged,{ WithLogged } from './home/page'
const Home = () => {
  const [isLogged, setisLogged] = useState(false)
  return (
    <div>
      {
        isLogged?
        <WithLogged />
        :
        <WithOutLogged />
      }
    </div>
  )
}

export default Home
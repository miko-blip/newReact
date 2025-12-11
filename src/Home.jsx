import React, { useContext } from 'react'
import { contextbox } from './Mycontext'

function Home() {
  let {theme} = useContext(contextbox)


  return (
  <div className={`h-[90vh]  ${theme == true ? "bg-sky-300" : "bg-sky-300"}  grid place-items-center content`}>
      <h1 className='text-4xl font-extralight '>HOME PAGE 5 </h1> yoooo
    </div>
  )
}

export default Home

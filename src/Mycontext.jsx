import React, { createContext, useState } from 'react'

export let contextbox = createContext()


function Mycontext({children}) {
    let [theme,SetTheme] = useState(true)


  return (
   <contextbox.Provider value={{theme}}>
    {children}
   </contextbox.Provider>
  )
}

export default Mycontext

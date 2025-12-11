import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Hooks from './Hooks'
import SalesApp from './SalesApp'
import Home from './Home'
import About from './About'
import Header from './Header'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Fetchmore from './fetchmore'
import Mycontext from './Mycontext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Mycontext>
       <BrowserRouter>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>  
          <Route path='/about' element={<About/>}/>  
          <Route path='/fetch' element={<Fetchmore/>}/>  
      </Routes>
    </BrowserRouter>
    </Mycontext>
    

    
  </StrictMode>,
)

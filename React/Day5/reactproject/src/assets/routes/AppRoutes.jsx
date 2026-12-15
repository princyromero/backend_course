import React from 'react'

import Home from './Home'
import Product from './Product'


const Approuter = () => {
  return (<>
  <Router>
    <Routes path ="/" element={<Home/>}/>
    <Routes path ="Product/" element={<Product/>}/>
   </Router> 

  
  </>)
}

export default Approuter
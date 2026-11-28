import Product from './pages/Product'
import './App.css'
import Users from './pages/Users'
import Navbar from './components/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
function App() {
  return(
    <>
  <BrowserRouter>
        <Navbar/>
       <Routes>
           <Route path='/'
           element = {<Home/>}
           />
                
           <Route path='/products'
           element = {<Product/>}
           />

           <Route path='/users'
           element={<Users/>}
           />
       </Routes>
  
  </BrowserRouter>
</>
  )      
}

export default App

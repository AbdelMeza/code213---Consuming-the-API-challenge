import { useState, useEffect } from 'react'
import './App.css'
import Product from './Pages/ProductsPage/Product'
import About from './Pages/AboutPage/About'
import Contact from './Pages/ContactPage/Contact'
import ProductDetails from './Pages/ProductDetails/ProductDetails'
import { Routes, Route } from 'react-router-dom'
import NavBar from '../Components/Navbar/Navbar'
import RouteProtection from '../Components/RouteProtection'
import { cartStore } from './Store/CartStore'

function App() {
  const [cartStatu, setCartStatu] = useState(false)
  const [connected, setConnected] = useState(false)
  const [username, setUsername] = useState('')
  const [products, setProducts] = useState([])

  const { cartProduct } = cartStore()

  return (
    <>
      <NavBar cartStatu={cartStatu} setCartStatu={setCartStatu} connected={connected} setConnected={setConnected} username={username} setUsername={setUsername} />
      <Routes>
        <Route path='' element={<Product products={products} setProducts={setProducts} />} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<Contact />} />
        <Route path='product/:id' element={
          <RouteProtection connected={connected} >
            <ProductDetails />
          </RouteProtection>
        } />
      </Routes>
    </>
  )
}

export default App

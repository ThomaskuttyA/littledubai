import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryShowcase from './components/CategoryShowcase'
import FeaturedProducts from './components/FeaturedProducts'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ProductDetailsModal from './components/ProductDetailsModal'
import './index.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <CategoryShowcase />
        <FeaturedProducts />
      </main>
      <Footer />
      <CartDrawer />
      <ProductDetailsModal />
    </div>
  )
}

export default App

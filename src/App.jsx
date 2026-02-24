import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryShowcase from './components/CategoryShowcase'
import FeaturedProducts from './components/FeaturedProducts'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ImageModal from './components/ImageModal'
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
      <ImageModal />
    </div>
  )
}

export default App

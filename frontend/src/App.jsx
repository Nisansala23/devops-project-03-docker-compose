import { useState, useEffect, useRef } from 'react'
import './index.css'

import { usePizzas } from './hooks/usePizzas'
import { useCart } from './hooks/useCart'

import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'

import HomeSection from './components/sections/HomeSection'
import AboutSection from './components/sections/AboutSection'
import PopularSection from './components/sections/PopularSection'
import ChefSection from './components/sections/ChefSection'
import ProductsSection from './components/sections/ProductsSection'
import AdminSection from './components/sections/AdminSection'

import TravelingPizza from './components/TravelingPizza'

export default function App() {
  const { pizzas, loading, error, fetchPizzas, addPizza, deletePizza } = usePizzas()
  const { cart, cartOpen, setCartOpen, addToCart, removeFromCart, totalItems, totalPrice } = useCart()

  const [activeNav, setActiveNav] = useState('home')
  const [navMenuOpen, setNavMenuOpen] = useState(false)
  const [showScrollUp, setShowScrollUp] = useState(false)
  const swiperRef = useRef(null)

  const scrollToSection = (id) => {
    setActiveNav(id)
    setNavMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pizza?')) return
    await deletePizza(id)
    removeFromCart(id)
  }

  useEffect(() => {
    fetchPizzas()

    const loadScript = src => new Promise((res, rej) => {
      if (document.querySelector(`script[src="${src}"]`)) return res()
      const s = document.createElement('script')
      s.src = src; s.async = true
      s.onload = res; s.onerror = rej
      document.body.appendChild(s)
    })

    Promise.all([
      loadScript('https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'),
      loadScript('https://unpkg.com/scrollreveal@4.0.9/dist/scrollreveal.min.js'),
    ]).then(() => {
      if (window.Swiper && !swiperRef.current) {
        swiperRef.current = new window.Swiper('.popular__swiper', {
          loop: true, grabCursor: true,
          slidesPerView: 'auto', centeredSlides: true, spaceBetween: 30,
        })
      }
      if (window.ScrollReveal) {
        const sr = window.ScrollReveal({ origin: 'top', distance: '60px', duration: 2500, delay: 300 })
        sr.reveal('.home__data, .popular__container, .footer')
        sr.reveal('.home__board', { delay: 700, origin: 'right' })
        sr.reveal('.home__pizza', { delay: 1400, origin: 'bottom', rotate: { z: -90 } })
        sr.reveal('.home__ingredient', { delay: 2000, interval: 100 })
        sr.reveal('.about__data, .recipe__list', { origin: 'right' })
        sr.reveal('.about__img, .recipe__img', { origin: 'left' })
        sr.reveal('.products__card', { interval: 100 })
      }
    })

    const onScroll = () => setShowScrollUp(window.scrollY >= 350)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="main-app">
      <CartDrawer
        cart={cart} cartOpen={cartOpen} setCartOpen={setCartOpen}
        removeFromCart={removeFromCart} totalPrice={totalPrice}
      />
      <TravelingPizza />
      <Header
        activeNav={activeNav} navMenuOpen={navMenuOpen}
        setNavMenuOpen={setNavMenuOpen} scrollToSection={scrollToSection}
        totalItems={totalItems} setCartOpen={setCartOpen}
      />

      <main>
        <HomeSection scrollToSection={scrollToSection} />
        <AboutSection scrollToSection={scrollToSection} />
        <PopularSection />
        <ChefSection />
        <ProductsSection
          pizzas={pizzas} loading={loading} error={error}
          onAddToCart={addToCart} onDelete={handleDelete}
        />
        <AdminSection onAdd={addPizza} />
      </main>

      <Footer />

      {/* SCROLL UP */}
      <a href="#home"
        className={`scrollup ${showScrollUp ? 'show-scroll' : ''}`}
        onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
        <i className="ri-arrow-up-line" />
      </a>
    </div>
  )
}
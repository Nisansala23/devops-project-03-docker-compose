import { useState } from 'react'

export function useCart() {
    const [cart, setCart] = useState([])
    const [cartOpen, setCartOpen] = useState(false)

    const addToCart = (pizza) =>
        setCart(prev => {
            const exists = prev.find(i => i.id === pizza.id)
            return exists
                ? prev.map(i => i.id === pizza.id ? { ...i, qty: i.qty + 1 } : i)
                : [...prev, { ...pizza, qty: 1 }]
        })

    const removeFromCart = (id) =>
        setCart(prev => prev.filter(i => i.id !== id))

    const totalItems = cart.reduce((s, i) => s + i.qty, 0)
    const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0)

    return {
        cart, cartOpen, setCartOpen,
        addToCart, removeFromCart,
        totalItems, totalPrice,
    }
}
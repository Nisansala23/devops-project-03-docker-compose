import { useState, useCallback } from 'react'
import { API_URL, MOCK_PIZZAS } from '../data/constants'

export function usePizzas() {
    const [pizzas, setPizzas] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // ── FETCH ──────────────────────────────────────────
    const fetchPizzas = useCallback(() => {
        fetch(API_URL)
            .then(res => {
                const ct = res.headers.get('content-type')
                if (!ct?.includes('application/json'))
                    throw new Error('Non-JSON response')
                return res.json()
            })
            .then(data => { setPizzas(data); setLoading(false) })
            .catch(err => {
                console.warn('Using mock data:', err.message)
                setPizzas(MOCK_PIZZAS)
                setLoading(false)
                setError(null)
            })
    }, [])

    // ── ADD ────────────────────────────────────────────
    const addPizza = async ({ name, price, tag, image }) => {
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, price: parseFloat(price), tag, image }),
            })
            if (!res.ok) throw new Error('Failed')
            fetchPizzas()
        } catch {
            // Optimistic fallback
            setPizzas(prev => [
                ...prev,
                { id: Date.now(), name, price: parseFloat(price), tag, image },
            ])
        }
    }

    // ── DELETE ─────────────────────────────────────────
    const deletePizza = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            fetchPizzas()
        } catch {
            setPizzas(prev => prev.filter(p => p.id !== id))
        }
    }

    return { pizzas, loading, error, fetchPizzas, addPizza, deletePizza }
}
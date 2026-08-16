import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function TravelingPizza() {
    const { scrollYProgress } = useScroll()
    const [isDocked, setIsDocked] = useState(false)

    const ABOUT_POS = 0.09
    const POPULAR_POS = 0.35
    const CHEF_POS = 0.46

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setIsDocked(latest >= CHEF_POS)
    })

    const x = useTransform(
        scrollYProgress,
        [0, ABOUT_POS, POPULAR_POS, CHEF_POS, 1],
        ['0vw', '-35vw', '0vw', '-10vw', '-10vw']
    )

    const y = useTransform(
        scrollYProgress,
        [0, ABOUT_POS, POPULAR_POS, CHEF_POS, 1],
        ['25vh', '10vh', '0vh', '5vh', '5vh']
    )

    const scale = useTransform(
        scrollYProgress,
        [0, ABOUT_POS, POPULAR_POS, CHEF_POS, 1],
        [1, 0.8, 0.45, 0.38, 0.38]
    )

    const rotate = useTransform(
        scrollYProgress,
        [0, ABOUT_POS, POPULAR_POS, CHEF_POS, 1],
        [0, 60, 120, 180, 180]
    )

    return (
        <>
            {/* ✅ TRAVELING pizza — shows while traveling */}
            {!isDocked && (
                <div className="traveling-pizza-layer">
                    <motion.div
                        className="traveling-pizza-wrapper"
                        style={{ x, y, scale, rotate }}
                    >
                        <img
                            src="/img/home-pizza.png"
                            alt="traveling pizza"
                            className="traveling-pizza-img"
                        />
                    </motion.div>
                </div>
            )}

            {/* ✅ STUCK pizza — glued to chef's hand */}
            {isDocked && <StuckPizzaInHand />}
        </>
    )
}

// ✅ Separate component that renders pizza INSIDE chef section
function StuckPizzaInHand() {
    useEffect(() => {
        const target = document.getElementById('pizza-target')
        if (!target) return

        const pizza = document.createElement('img')
        pizza.src = '/img/home-pizza.png'
        pizza.alt = 'pizza'
        pizza.className = 'stuck-pizza'
        target.appendChild(pizza)

        return () => {
            if (pizza.parentNode) pizza.parentNode.removeChild(pizza)
        }
    }, [])

    return null
}
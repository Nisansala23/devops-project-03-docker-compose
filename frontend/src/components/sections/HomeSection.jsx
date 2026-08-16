import { useState, useEffect } from 'react'

const PIZZA_IMAGES = [
    '/img/home-pizza.png',
    '/img/product-1.png',
    '/img/product-2.png',
]

export default function HomeSection({ scrollToSection }) {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % PIZZA_IMAGES.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const handlePrev = () =>
        setActiveIndex(prev => (prev - 1 + PIZZA_IMAGES.length) % PIZZA_IMAGES.length)

    const handleNext = () =>
        setActiveIndex(prev => (prev + 1) % PIZZA_IMAGES.length)

    return (
        <section className="home section" id="home">
            <div className="home__container container">

                {/* CENTER TEXT */}
                <div className="home__data">
                    <h1 className="home__title">
                        Your Delicious <br /> Pizza Starts Here!
                    </h1>
                    <p className="home__description">
                        Gather your friends and family and enjoy the best pizza in town.
                        Freshly made and delivered hot!
                    </p>
                    <button className="button" onClick={() => scrollToSection('products')}>
                        View Our Menu
                    </button>
                </div>

                {/* SPACE for TravelingPizza to appear (empty container) */}
                <div className="home__pizza-space">
                    {/* Left arrow - stays for user control */}
                    <button className="home__arrow home__arrow--left" onClick={handlePrev}>
                        <i className="ri-arrow-left-s-line"></i>
                    </button>

                    {/* Empty middle space - TravelingPizza will appear here */}
                    <div className="home__pizza-slot"></div>

                    {/* Right arrow */}
                    <button className="home__arrow home__arrow--right" onClick={handleNext}>
                        <i className="ri-arrow-right-s-line"></i>
                    </button>
                </div>

                {/* FLOATING INGREDIENTS - LEFT */}
                <img src="/img/home-leaf-1.png" alt="leaf" className="home__ingredient ing-left-1" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-olive.png" alt="olive" className="home__ingredient ing-left-2" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-tomato.png" alt="tomato" className="home__ingredient ing-left-3" onError={e => e.target.style.display = 'none'} />

                {/* FLOATING INGREDIENTS - RIGHT */}
                <img src="/img/home-pepperoni.png" alt="pepperoni" className="home__ingredient ing-right-1" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-leaf-2.png" alt="leaf" className="home__ingredient ing-right-2" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-mushroom.png" alt="mushroom" className="home__ingredient ing-right-3" onError={e => e.target.style.display = 'none'} />

            </div>
        </section>
    )
}
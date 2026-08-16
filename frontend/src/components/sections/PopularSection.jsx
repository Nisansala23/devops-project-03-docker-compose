const POPULAR_PIZZAS = [
    {
        id: 1,
        name: 'Vegetable Pizza',
        price: 12.99,
        image: '/img/popular-1.png',
        description: 'Fresh veggies with mozzarella',
        color: '#E8F5D8'   // soft green
    },
    {
        id: 2,
        name: 'Mushroom Pizza',
        price: 15.99,
        image: '/img/popular-2.png',
        description: 'Rich mushrooms with cheese',
        color: '#FCE0DC'   // soft pink (MIDDLE - pizza will dock here)
    },
    {
        id: 3,
        name: 'Mix Veg Pizza',
        price: 13.99,
        image: '/img/popular-3.png',
        description: 'Colorful mix of vegetables',
        color: '#FFF3C4'   // soft yellow
    }
]

export default function PopularSection({ scrollToSection }) {
    return (
        <section className="popular section" id="popular">
            <div className="popular__container container">

                {/* HEADER */}
                <div className="popular__data">
                    <h2 className="section__title">
                        Your <span style={{ color: 'var(--first-color)' }}>Delicious</span> Pizza <br />
                        Starts Here!
                    </h2>
                    <p style={{ color: 'var(--text-color)', maxWidth: '500px', margin: '0 auto' }}>
                        Gather your friends and family and enjoy the best pizza in town.
                        Freshly made and delivered hot!
                    </p>
                </div>

                {/* 3 CARD GRID */}
                <div className="popular__grid">
                    {POPULAR_PIZZAS.map((pizza, idx) => (
                        <div
                            key={pizza.id}
                            className={`popular__card ${idx === 1 ? 'popular__card--middle' : ''}`}
                            style={{ backgroundColor: pizza.color }}
                        >
                            {/* MIDDLE CARD - empty slot for traveling pizza */}
                            {idx === 1 ? (
                                <div className="popular__pizza-slot"></div>
                            ) : (
                                <img src={pizza.image} alt={pizza.name} className="popular__img" />
                            )}

                            <h3 className="popular__name">{pizza.name}</h3>
                            <span className="popular__price">${pizza.price}</span>
                            <p className="popular__desc">{pizza.description}</p>
                            <button className="popular__btn">Buy Now</button>
                        </div>
                    ))}
                </div>

                {/* VIEW MENU BUTTON */}
                <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                    <button
                        className="button"
                        style={{ background: 'var(--title-color)' }}
                        onClick={() => scrollToSection('products')}
                    >
                        View Our Menu
                    </button>
                </div>

            </div>
        </section>
    )
}
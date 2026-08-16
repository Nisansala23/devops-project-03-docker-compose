export default function AboutSection({ scrollToSection }) {
    return (
        <section className="about section" id="about">
            <div className="about__container container grid">

                {/* LEFT - EMPTY SPACE for TravelingPizza to dock here */}
                <div className="about__pizza-slot"></div>

                {/* RIGHT - TEXT */}
                <div className="about__data">
                    <h2 className="section__title" style={{ textAlign: 'left' }}>
                        Learn More About <br /> Our History
                    </h2>
                    <p style={{ lineHeight: '1.7', marginBottom: '2rem' }}>
                        The secret to success is the best ingredients to make a better pizza.
                        Today we strive for perfection, just as we have been doing for 15 years
                        when we first opened the pizzeria in Lima - Peru.
                    </p>
                    <button className="button" onClick={() => scrollToSection('popular')}>
                        The Best Pizzas
                    </button>
                </div>

                {/* ✅ FLOATING INGREDIENTS - LEFT */}
                <img src="/img/home-leaf-1.png" alt="leaf" className="about__ingredient about-ing-left-1" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-olive.png" alt="olive" className="about__ingredient about-ing-left-2" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-tomato.png" alt="tomato" className="about__ingredient about-ing-left-3" onError={e => e.target.style.display = 'none'} />

                {/* ✅ FLOATING INGREDIENTS - RIGHT */}
                <img src="/img/home-pepperoni.png" alt="pepperoni" className="about__ingredient about-ing-right-1" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-leaf-2.png" alt="leaf" className="about__ingredient about-ing-right-2" onError={e => e.target.style.display = 'none'} />
                <img src="/img/home-mushroom.png" alt="mushroom" className="about__ingredient about-ing-right-3" onError={e => e.target.style.display = 'none'} />

            </div>
        </section>
    )
}
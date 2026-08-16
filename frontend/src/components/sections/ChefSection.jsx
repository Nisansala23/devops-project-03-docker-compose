export default function ChefSection() {
    return (
        <section className="chef section" id="chef">
            <div className="chef__container container">

                {/* LEFT - CHEF IN CIRCLE */}
                <div className="chef__image-wrap">
                    <img
                        src="/img/chef.png"
                        alt="Master Chef"
                        className="chef__img"
                    />
                </div>

                {/* ✅ Pizza target - OUTSIDE circle */}
                <div className="chef__pizza-target" id="pizza-target"></div>

                {/* RIGHT - TEXT */}
                <div className="chef__data">
                    <h2 className="chef__title">
                        Meet the <span className="chef__highlight">Maestro</span> <br />
                        Behind the Magic!
                    </h2>
                    <p className="chef__desc">
                        The head chef isn't just passionate about pizza —
                        he's obsessed with it. 15 years of experience and
                        countless recipes make every pizza a masterpiece of taste
                        and texture.
                    </p>
                    <p className="chef__desc">
                        From hand-tossed dough to perfectly toppings,
                        our chef ensures every slice delivers joy.
                    </p>
                    <button className="chef__btn">Learn More</button>
                </div>

            </div>
        </section>
    )
}
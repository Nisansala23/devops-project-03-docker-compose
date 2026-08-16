export default function ProductsSection({
    pizzas, loading, error, onAddToCart, onDelete
}) {
    return (
        <section className="products section" id="products">
            <h2 className="section__title">The Most <br /> Devoured Pizzas</h2>
            <div className="products__container container grid">

                {loading ? (
                    <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>
                        Loading menu items...
                    </p>
                ) : error ? (
                    <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--first-color)' }}>
                        Error: {error}
                    </p>
                ) : pizzas.length === 0 ? (
                    <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>
                        No pizzas yet. Add some below!
                    </p>
                ) : (
                    pizzas.map(pizza => (
                        <article className="products__card" key={pizza.id}>
                            <img src={pizza.image} alt={pizza.name} className="products__img" />
                            <span className="products__tag">{pizza.tag}</span>
                            <h3 className="products__name">{pizza.name}</h3>
                            <div className="products__card-footer">
                                <span className="products__price">${pizza.price}</span>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button className="products__button"
                                        onClick={() => onAddToCart(pizza)} title="Add to cart">
                                        <i className="ri-shopping-bag-3-fill" />
                                    </button>
                                    <button className="products__del-btn"
                                        onClick={() => onDelete(pizza.id)} title="Delete">
                                        <i className="ri-delete-bin-line" />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))
                )}

            </div>
        </section>
    )
}
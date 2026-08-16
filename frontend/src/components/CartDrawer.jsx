export default function CartDrawer({
    cart, cartOpen, setCartOpen, removeFromCart, totalPrice
}) {
    return (
        <>
            <div
                className={`cart-overlay ${cartOpen ? 'open' : ''}`}
                onClick={() => setCartOpen(false)}
            />

            <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
                {/* TOP */}
                <div className="drawer-top">
                    <h3 className="drawer-title">Your Order</h3>
                    <button className="cart__btn" onClick={() => setCartOpen(false)}>
                        <i className="ri-close-line" />
                    </button>
                </div>

                {/* ITEMS */}
                <div className="drawer-items">
                    {cart.length === 0 ? (
                        <p style={{ textAlign: 'center', margin: 'auto 0' }}>
                            Your cart is empty 🍕
                        </p>
                    ) : (
                        cart.map(item => (
                            <div className="drawer-item" key={item.id}>
                                <img src={item.image} alt={item.name} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, color: 'var(--title-color)' }}>
                                        {item.name}
                                    </div>
                                    <div style={{ color: 'var(--gold-color)', fontSize: '0.85rem' }}>
                                        ${item.price} × {item.qty}
                                    </div>
                                </div>
                                <button
                                    className="products__del-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <i className="ri-delete-bin-line" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* CHECKOUT */}
                {cart.length > 0 && (
                    <div style={{
                        marginTop: 'auto',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid rgba(255,255,255,0.08)'
                    }}>
                        <div style={{
                            display: 'flex', justifyContent: 'space-between',
                            marginBottom: '1rem',
                            fontFamily: 'var(--second-font)', fontSize: '1.3rem'
                        }}>
                            <span>Total:</span>
                            <span style={{ color: 'var(--gold-color)' }}>
                                ${totalPrice.toFixed(2)}
                            </span>
                        </div>
                        <button className="button" style={{ width: '100%' }}>
                            Checkout Now
                        </button>
                    </div>
                )}
            </aside>
        </>
    )
}
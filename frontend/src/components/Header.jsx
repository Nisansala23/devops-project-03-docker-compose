export default function Header({
    activeNav, navMenuOpen, setNavMenuOpen, scrollToSection, totalItems, setCartOpen
}) {
    const links = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About us' },
        { id: 'popular', label: 'Popular' },
        { id: 'chef', label: 'Chef' },
        { id: 'products', label: 'Products' },
        { id: 'contact', label: 'Contact' },
    ]

    return (
        <header className="header" id="header">
            <nav className="nav container">

                {/* LOGO */}
                <div className="nav__logo" onClick={() => scrollToSection('home')}>
                    <img src="/img/logo-pizza.svg" alt="logo"
                        onError={e => e.target.style.display = 'none'} />
                    Pizza
                </div>

                {/* NAV MENU */}
                <div className={`nav__menu ${navMenuOpen ? 'show-menu' : ''}`}>
                    <ul className="nav__list">
                        {links.map(({ id, label }) => (
                            <li key={id}>
                                <span
                                    className={`nav__link ${activeNav === id ? 'active-link' : ''}`}
                                    onClick={() => scrollToSection(id)}
                                >
                                    {label}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="nav__close" onClick={() => setNavMenuOpen(false)}>
                        <i className="ri-close-large-line" />
                    </div>
                </div>

                {/* ACTIONS */}
                <div className="nav__actions">
                    <button className="cart__btn" onClick={() => setCartOpen(true)}>
                        <i className="ri-shopping-bag-3-line" />
                        {totalItems > 0 && <span className="cart__badge">{totalItems}</span>}
                    </button>
                    <div className="nav__toggle" onClick={() => setNavMenuOpen(true)}>
                        <i className="ri-apps-2-fill" />
                    </div>
                </div>

            </nav>
        </header>
    )
}
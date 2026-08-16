export default function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="footer__container container">

                {/* MAIN GRID */}
                <div className="footer__grid">

                    {/* BRAND */}
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <img src="/img/logo.png" alt="Pizza" onError={e => e.target.style.display = 'none'} />
                            <span>Pizza</span>
                        </div>
                        <p className="footer__desc">
                            Delicious pizza made with love and the freshest ingredients since day one.
                        </p>
                        <div className="footer__social">
                            <a href="#" className="footer__social-link" aria-label="Facebook">
                                <i className="ri-facebook-circle-fill" />
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Instagram">
                                <i className="ri-instagram-fill" />
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Twitter">
                                <i className="ri-twitter-x-fill" />
                            </a>
                            <a href="#" className="footer__social-link" aria-label="WhatsApp">
                                <i className="ri-whatsapp-fill" />
                            </a>
                        </div>
                    </div>

                    {/* CONTACT INFO */}
                    <div className="footer__col">
                        <h3 className="footer__title">Contact</h3>
                        <ul className="footer__list">
                            <li>
                                <i className="ri-phone-fill" />
                                <span>+00-987-7654-321</span>
                            </li>
                            <li>
                                <i className="ri-mail-fill" />
                                <span>hello@pizza.com</span>
                            </li>
                            <li>
                                <i className="ri-map-pin-fill" />
                                <span>Lima - Sun City - Peru</span>
                            </li>
                        </ul>
                    </div>

                    {/* HOURS */}
                    <div className="footer__col">
                        <h3 className="footer__title">Open Hours</h3>
                        <ul className="footer__list">
                            <li>
                                <i className="ri-time-fill" />
                                <span>Mon - Fri: 10AM - 11PM</span>
                            </li>
                            <li>
                                <i className="ri-time-fill" />
                                <span>Sat - Sun: 12PM - 12AM</span>
                            </li>
                        </ul>
                    </div>

                    {/* PAYMENT */}
                    <div className="footer__col">
                        <h3 className="footer__title">We Accept</h3>
                        <div className="footer__pay">
                            {[1, 2, 3, 4].map(n => (
                                <img key={n}
                                    src={`/img/footer-card-${n}.png`}
                                    alt="card"
                                    className="footer__pay-img"
                                    onError={e => e.target.style.display = 'none'} />
                            ))}
                        </div>
                    </div>

                </div>

                {/* COPYRIGHT */}
                <div className="footer__bottom">
                    <span className="footer__copy">
                        &copy; 2025 Pizza Shop. All Rights Reserved.
                    </span>
                </div>

            </div>
        </footer>
    )
}
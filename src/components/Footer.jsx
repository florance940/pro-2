import React from 'react';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiSend } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-col brand-col">
                        <div className="footer-logo">
                            <span className="logo-icon">✨</span>
                            <span className="logo-text">PremiumStore</span>
                        </div>
                        <p className="footer-desc">
                            Elevating your lifestyle with premium quality products.
                            Designed for those who appreciate excellence.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><FiInstagram /></a>
                            <a href="#" aria-label="Twitter"><FiTwitter /></a>
                            <a href="#" aria-label="Facebook"><FiFacebook /></a>
                            <a href="#" aria-label="YouTube"><FiYoutube /></a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Support</h4>
                        <ul className="footer-links">
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Returns</a></li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className="footer-col newsletter-col">
                        <h4 className="footer-heading">Stay Updated</h4>
                        <p className="footer-desc">Subscribe for exclusive offers and new arrivals.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Your email address" required />
                            <button type="submit" aria-label="Subscribe">
                                <FiSend />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 PremiumStore. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

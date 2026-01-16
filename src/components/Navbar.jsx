import React, { useState } from 'react';
import { FiShoppingBag, FiSearch, FiUser, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ cartCount }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                <div className="navbar-logo">
                    <span className="logo-icon">✨</span>
                    <span className="logo-text">PremiumStore</span>
                </div>

                <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
                    <a href="#" className="nav-link active">Home</a>
                    <a href="#" className="nav-link">Shop</a>
                    <a href="#" className="nav-link">Collections</a>
                    <a href="#" className="nav-link">About</a>
                    <a href="#" className="nav-link">Contact</a>
                </div>

                <div className="navbar-icons">
                    <button className="icon-btn" aria-label="Search">
                        <FiSearch />
                    </button>
                    <button className="icon-btn" aria-label="Account">
                        <FiUser />
                    </button>
                    <button className="icon-btn cart-btn" aria-label="Cart">
                        <FiShoppingBag />
                        <span className="cart-badge">{cartCount}</span>
                    </button>
                    <button
                        className="icon-btn mobile-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

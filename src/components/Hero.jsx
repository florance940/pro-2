import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <header className="hero-section">
            <div className="container hero-content">
                <div className="hero-text">
                    <span className="hero-badge">New Arrivals 2026</span>
                    <h1 className="hero-title">
                        Elevate Your <br />
                        <span className="gradient-text">Lifestyle Today</span>
                    </h1>
                    <p className="hero-subtitle">
                        Experience the future of shopping with our curated collection of premium products.
                        Quality meets innovation in every item.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">Shop Now</button>
                        <button className="btn btn-secondary">Learn More</button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-card glass-card">
                        <div className="glow-effect"></div>
                        <div className="card-content">
                            <span className="card-tag">Premium</span>
                            <h3>Exclusive Offer</h3>
                            <p>Get 20% off on your first order</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-background-glow"></div>
        </header>
    );
};

export default Hero;

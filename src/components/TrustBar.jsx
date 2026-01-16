import React from 'react';
import { FiTruck, FiShield, FiClock, FiRefreshCw } from 'react-icons/fi';
import './TrustBar.css';

const TrustBar = () => {
    const features = [
        {
            icon: <FiTruck />,
            title: "Free Shipping",
            desc: "On all orders over $50"
        },
        {
            icon: <FiShield />,
            title: "Secure Payment",
            desc: "100% protected payments"
        },
        {
            icon: <FiClock />,
            title: "24/7 Support",
            desc: "Dedicated support team"
        },
        {
            icon: <FiRefreshCw />,
            title: "Money Back",
            desc: "30 days guarantee"
        }
    ];

    return (
        <section className="trust-bar">
            <div className="container trust-grid">
                {features.map((feature, index) => (
                    <div className="trust-item" key={index}>
                        <div className="trust-icon">{feature.icon}</div>
                        <div className="trust-content">
                            <h4 className="trust-title">{feature.title}</h4>
                            <p className="trust-desc">{feature.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBar;

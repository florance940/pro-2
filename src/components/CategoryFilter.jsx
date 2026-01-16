import React from 'react';
import './CategoryFilter.css';

const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing"
];

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
    return (
        <div className="category-filter">
            {categories.map((cat) => (
                <button
                    key={cat}
                    className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;

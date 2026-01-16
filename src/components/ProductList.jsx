import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import CategoryFilter from './CategoryFilter';

const ProductList = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Failed to load products. Please try again later.");
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    if (loading) {
        return <div className="loading-spinner"></div>;
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', color: 'var(--color-secondary)', marginTop: '2rem' }}>
                {error}
            </div>
        );
    }

    return (
        <>
            <div className="container" style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Our Collection</h2>
                <p className="subtitle" style={{ marginBottom: '2rem' }}>
                    Browse through our extensive range of premium items.
                </p>
                <CategoryFilter
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                />
            </div>

            <div className="product-grid">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={() => addToCart(product)}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
                    No products found in this category.
                </div>
            )}
        </>
    );
};

export default ProductList;

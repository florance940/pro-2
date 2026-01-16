import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card" id={`product-${product.id}`}>
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>
        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-rating">
            <span className="star">★</span>
            <span>{product.rating?.rate}</span>
            <span className="count">({product.rating?.count})</span>
          </div>
        </div>
        <button className="add-to-cart-btn" onClick={onAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

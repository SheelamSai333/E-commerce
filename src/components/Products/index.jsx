import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../contexts/cartContext';
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import './index.css';
import Cart from '../Cart';

const Products = ({ selectedCategory }) => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [loading, setLoading] = useState(true);

  const { cart, increment, decrement } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://apis2.ccbp.in/nxt-mart/category-list-details');
        const data = await res.json();
        setCategoriesData(data.categories);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter categories based on selectedCategory
  const filteredCategories =
    selectedCategory === 'All'
      ? categoriesData
      : categoriesData.filter((cat) => cat.name === selectedCategory);

  if (loading) {
    return <p>Loading products...</p>;
  }

  return (
    <div className="products-container">
      {filteredCategories.map((category) => (
        <div key={category.id} className="category-section">
          <h2 className="category-title">{category.name} &gt;</h2>
          <div className="products-grid">
            {category.products.map((product) => {
              const quantity = cart[product.id] || 0; 

              return (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <p className="product-name">{product.name}</p>
                  <p className="product-weight">{product.weight}</p>
                  <p className="product-price">₹ {product.price}</p>

                  {quantity === 0 ? (
                    <button onClick={() => increment(product.id)} className="add-btn">
                      ADD
                    </button>
                  ) : (
                    <div className="btns">
                      <button onClick={() => decrement(product.id)}><FaMinus /></button>
                      <span className='quantity'>{quantity}</span>
                      <button onClick={() => increment(product.id)}><FaPlus /></button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;

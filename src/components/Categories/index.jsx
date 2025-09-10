import React, { useState } from 'react';
import './index.css';

const categoriesList = [
  'All',
  'Fruits & Vegetables',
  'Cold Drinks & Juices',
  'Beverages',
  'Foodgrains, Oil & Masala',
  'Bakery, Cakes & Dairy',
  'Snacks & Branded Foods',
  'Gourmet & World Food',
  'Baby Care',
  'Cleaning & Household',
  'Beauty & Hygiene',
  'Kitchen, Garden & Pets',
  'Chocolates & Candies',
  'Dry Fruits',
  'Indian Mithai',
  
];

const Categories = ({ onSelectCategory }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const handleClick = (category) => {
    setActiveCategory(category);
    onSelectCategory(category);
  };

  return (
    <div className="categories-container">
      <h3>Categories</h3>
      <ul className="category-list">
        {categoriesList.map((category) => (
          <li
            key={category}
            className={`category-item ${activeCategory === category ? 'active' : ''}`}
            onClick={() => handleClick(category)}
          >
            {category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;

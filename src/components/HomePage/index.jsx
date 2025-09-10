import React, { useState } from 'react';
import Categories from '../Categories';
import Products from '../Products';
import './index.css';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="home-page-container">
      <Categories onSelectCategory={setSelectedCategory} />
      <Products selectedCategory={selectedCategory} />
    </div>
  );
};

export default HomePage;

import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../contexts/cartContext";
import { BsCart3 } from "react-icons/bs";
import "./index.css"
import { BiColor } from "react-icons/bi";

const Cart = () => {
  const { cart, increment, decrement } = useContext(CartContext);
  const [allProducts, setAllProducts] = useState([]);

  // Fetch products once (same API as Products)
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://apis2.ccbp.in/nxt-mart/category-list-details");
      const data = await res.json();
      const products = [];
        data.categories.map(cat => {
          cat.products.map(product => {
            products.push(product);
  });
});

      setAllProducts(products);
    };
    fetchProducts();
  }, []);

  // Filter only items that are in cart
  const cartItems = allProducts.filter(product => cart[product.id]);

  if (cartItems.length === 0) {
    return(
       <div className="cartempty">
        <BsCart3 />
      <p>Your cart is empty</p>
    </div>
    );
  }

  return (
    <div className="cart-container">
      <h2 className="carth">Your Cart</h2>
      {cartItems.map(product => (
        <div key={product.id} className="cart-item">
          <div className="halfside">
            <img src={product.image} alt={product.name} className="cart-img" />
              <div className="cart-info">
                <p className="productname">{product.name}</p>
                <p>{product.price}</p>
              </div>
          </div>
            <div className="btnsBox">
              <button className="btnsm" onClick={() => decrement(product.id)}>-</button>
              <span className="value">{cart[product.id]}</span>
              <button className="btnsp" onClick={() => increment(product.id)}>+</button>
            </div>
        </div>
      ))}

      {/* Total calculation */}
      <h3>
        Total: ₹{" "}
        {cartItems.reduce(
          (sum, item) => sum + Number(item.price.replace("₹", "")) * (cart[item.id] || 0),
          0
        )}
      </h3>

    </div>
  );
};

export default Cart;

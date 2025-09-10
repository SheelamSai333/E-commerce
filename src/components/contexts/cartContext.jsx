import React from "react";
import  { useState } from "react";
import {  createContext} from "react";

export const CartContext = React.createContext()

export default function CartProvider({children}){
    const [cart, setCart] = useState([]);

  const increment = (id) => {
    setCart(prev =>

    ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const decrement = (id) => {
  setCart(prev => {
    if (!prev[id]) return prev; // product not in cart → no change
    const newQty = prev[id] - 1;

    if (newQty <= 0) {
      const copy = { ...prev };
      delete copy[id];     // remove item completely
      return copy;
    }

    return { ...prev, [id]: newQty }; // update with new quantity
  });
    
};

    return <CartContext.Provider value={{cart,increment,decrement}}>
        {children}
    </CartContext.Provider>
}
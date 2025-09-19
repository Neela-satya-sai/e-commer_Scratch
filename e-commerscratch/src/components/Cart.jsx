import React from 'react';
import { useState } from 'react';
import { CartContext } from '../Context/CartContext';
import { useContext } from 'react';
const Cart = () => {

  let {cart, removeProductFromCart} = useContext(CartContext);
  
  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map((product) => (
        <div key={product.id}>
          <img src={product.thumbnail} alt={product.title} />
          <h3>{product.title}</h3>
          <p>Price: ₹{product.price}</p>
          <button onClick={() => removeProductFromCart(product.id)}>Remove</button>
        </div>  
      ))}
    </div>
  );
};

export default Cart;

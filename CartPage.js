import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseItem, decreaseItem, removeItem } from '../store';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Shopping Cart</h2>
      {cart.items.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', border: '1px solid gray', padding: '10px', marginBottom: '10px' }}>
          <img src={item.thumbnail} alt={item.name} width="100" />
          <div style={{ marginLeft: '20px', flex: 1 }}>
            <h3>{item.name}</h3>
            <p>₹{item.price} x {item.quantity}</p>
            <button onClick={() => dispatch(increaseItem(item.id))}>+</button>
            <button onClick={() => dispatch(decreaseItem(item.id))}>-</button>
            <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
          </div>
        </div>
      ))}
      <h3>Total Items: {cart.totalQuantity}</h3>
      <h3>Total Price: ₹{cart.totalPrice}</h3>
      <button onClick={() => alert('Coming Soon!')}>Checkout</button>
      <Link to="/products">
        <button style={{ marginLeft: '10px' }}>Continue Shopping</button>
      </Link>
    </div>
  );
};

export default CartPage;

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store';

const products = [
  { id: 1, name: 'Monstera', price: 500, category: 'Indoor', thumbnail: 'url("https://greenboog.com/wp-content/uploads/2023/11/Monstera-deliciosa.webp")' },
  { id: 2, name: 'Fiddle Leaf', price: 600, category: 'Indoor', thumbnail: 'url("https://www.thespruce.com/thmb/lqtFsKArHjDEugR06R3k1EZHs58=/6590x0/filters:no_upscale():max_bytes(150000):strip_icc()/grow-fiddle-leaf-fig-indoors-1902756-hero-feca31e64e91430794e2bdcc9fa1e901.jpg")' },
  { id: 3, name: 'Aloe Vera', price: 300, category: 'Medicinal', thumbnail: 'url("https://greenboog.com/wp-content/uploads/2023/11/Monstera-deliciosa.webp")' },
  { id: 4, name: 'Basil', price: 200, category: 'Herbs', thumbnail: '/assets/basil.jpg' },
  { id: 5, name: 'Cactus', price: 400, category: 'Succulent', thumbnail: '/assets/cactus.jpg' },
  { id: 6, name: 'Snake Plant', price: 450, category: 'Indoor', thumbnail: '/assets/snake.jpg' }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Our Plants</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid gray', padding: '10px', width: '200px' }}>
            <img src={product.thumbnail} alt={product.name} width="100%" />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button
              disabled={cart.items.find(item => item.id === product.id)}
              onClick={() => dispatch(addItem(product))}
            >
              {cart.items.find(item => item.id === product.id) ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

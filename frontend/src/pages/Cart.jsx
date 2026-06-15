import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import WhatsAppButton from '../components/WhatsAppButton';

const Cart = () => {
  const { state, dispatch, cartTotalAmount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="section container fade-in">
      <h2 className="section-title text-center">Your Cart</h2>
      <div className="title-underline mx-auto" style={{ marginBottom: '30px' }}></div>
      
      {state.items.length === 0 ? (
        <div className="text-center">
          <p>Your cart is empty.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
            <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
            <WhatsAppButton styleClass="btn btn-outline" />
          </div>
        </div>
      ) : (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {state.items.map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #ddd' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                <div>
                  <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                  <p style={{ margin: 0, color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}/-</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => dispatch({ type: 'DECREASE_QTY', payload: item })} className="btn btn-outline btn-sm">-</button>
                <span>{item.qty}</span>
                <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })} className="btn btn-outline btn-sm">+</button>
                <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item })} className="btn" style={{ marginLeft: '10px', background: 'transparent', color: '#dc3545', border: 'none', cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '8px', flexWrap: 'wrap', gap: '15px' }}>
            <h3 style={{ margin: 0 }}>Total: ₹{cartTotalAmount}/-</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => dispatch({ type: 'CLEAR_CART' })} className="btn btn-outline">Clear</button>
              <WhatsAppButton styleClass="btn btn-outline" />
              <button onClick={() => navigate('/checkout')} className="btn btn-primary">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

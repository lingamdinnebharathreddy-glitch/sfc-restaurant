import React from 'react';
import { useCart } from '../context/CartContext';
import { FaWhatsapp } from 'react-icons/fa'; // Assuming react-icons is installed

const WhatsAppButton = ({ styleClass = 'btn btn-primary' }) => {
  const { state, cartTotalAmount } = useCart();

  const handleWhatsAppClick = () => {
    let message = 'Hello SFC Restaurant! I would like to place a new order:%0A%0A';
    
    if (state.items.length === 0) {
      message = 'Hello SFC Restaurant! I would like to place an order. Can I see today\'s specials?';
    } else {
      state.items.forEach(item => {
        message += `${item.qty}x ${item.name} - ₹${item.price * item.qty}%0A`;
      });
      message += `%0A*Total Amount: ₹${cartTotalAmount}*`;
      message += '%0A%0APlease let me know the estimated delivery time and payment details.';
    }

    const whatsappUrl = `https://wa.me/919876543210?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button 
      onClick={handleWhatsAppClick} 
      className={styleClass} 
      style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}
    >
      <FaWhatsapp size={20} /> Order via WhatsApp
    </button>
  );
};

export default WhatsAppButton;

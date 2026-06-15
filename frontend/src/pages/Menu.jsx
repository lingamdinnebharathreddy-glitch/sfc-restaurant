import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { categories, menuData as fallbackData } from '../data/menuData';
import { useCart } from '../context/CartContext';
import WhatsAppButton from '../components/WhatsAppButton';
import './Menu.css';

const Menu = () => {
  const queryParams = new URLSearchParams(window.location.search);
  const initialCategory = queryParams.get('category') || 'All';
  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { dispatch } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data } = await axios.get('/api/menu');
        if (data && data.length > 0) {
          setMenuItems(data);
        } else {
          setMenuItems(fallbackData);
        }
      } catch (error) {
        console.error('Error fetching menu, using fallback data', error);
        setMenuItems(fallbackData);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' ? true : item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredItems = menuItems.filter(item => item.isFeatured).slice(0, 4);
  if (featuredItems.length === 0) {
    // fallback if no featured items
    featuredItems.push(...menuItems.slice(0, 4));
  }

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#ffc107' : '#e4e5e9', fontSize: '1.2rem' }}>★</span>
      );
    }
    return stars;
  };

  const renderMenuItemCard = (item, index) => {
    const isOutOfStock = item.countInStock <= 0;
    
    return (
      <div className="menu-item-card" key={item._id || index} style={{ opacity: isOutOfStock ? 0.6 : 1, position: 'relative' }}>
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          onError={(e) => { e.target.src = '/images/combo_1781167933256.png'; }} 
        />
        {isOutOfStock && (
          <div style={{ position: 'absolute', top: '10px', right: '10px', background: '#dc3545', color: 'white', padding: '5px 10px', borderRadius: '4px', fontWeight: 'bold' }}>
            Out of Stock
          </div>
        )}
        <div className="menu-item-info">
          <h3>{item.name}</h3>
          <div style={{ marginBottom: '5px' }}>
            {renderStars(item.averageRating || 0)} <span style={{ fontSize: '0.8rem', color: '#666' }}>({item.numReviews || 0})</span>
            <Link to={`/review/${item._id}`} style={{marginLeft: '10px', fontSize: '0.8rem', color: 'var(--primary)', textDecoration: 'underline'}}>Reviews</Link>
          </div>
          <p>{item.description}</p>
          <div className="menu-item-footer">
            <span className="price">₹{item.price}/-</span>
            <button 
              onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })} 
              className={`btn btn-sm ${isOutOfStock ? 'btn-secondary' : 'btn-outline'}`}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Sold Out' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="menu-page section">
      <div className="container">
        <h1 className="section-title text-center">Our Menu</h1>
        <div className="title-underline mx-auto"></div>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
          <WhatsAppButton styleClass="btn btn-outline" />
        </div>

        <div className="menu-layout">
          {/* Sidebar / Category Nav */}
          <div className="menu-categories">
            <div style={{ marginBottom: '15px' }}>
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <button 
              className={`category-btn ${activeCategory === 'All' ? 'active' : ''}`}
              onClick={() => setActiveCategory('All')}
            >
              All Items
              {activeCategory === 'All' && <span className="arrow">▼</span>}
            </button>
            {categories.map((category, index) => (
              <button 
                key={index}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                {activeCategory === category && <span className="arrow">▼</span>}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="menu-items">
            {loading ? (
              <p>Loading menu...</p>
            ) : filteredItems.length === 0 ? (
              <p>No items found.</p>
            ) : (
              <>
                {searchQuery === '' && activeCategory === 'All' && (
                  <div style={{ marginBottom: '30px' }}>
                    <h2 style={{ marginBottom: '15px', color: 'var(--primary)' }}>🔥 Popular & Featured</h2>
                    <div className="items-grid fade-in">
                      {featuredItems.map((item, index) => renderMenuItemCard(item, `feat-${index}`))}
                    </div>
                    <hr style={{ margin: '30px 0', borderTop: '1px solid #eee' }} />
                  </div>
                )}
                
                <h2 style={{ marginBottom: '15px' }}>{activeCategory === 'All' ? 'All Items' : activeCategory}</h2>
                <div className="items-grid fade-in" key={activeCategory + searchQuery}>
                  {filteredItems.map((item, index) => renderMenuItemCard(item, index))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;

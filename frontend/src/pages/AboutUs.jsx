import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();
  return (
    <div className="about-page section fade-in">
      <div className="container">
        <h1 className="section-title text-center">About SFC</h1>
        <div className="title-underline mx-auto"></div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '40px', alignItems: 'center' }}>
          
          {/* Left Side: Professional Branding Placeholder instead of stock images */}
          <div style={{ flex: '1 1 450px', background: 'var(--primary)', padding: '50px', borderRadius: '15px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', boxShadow: '0 15px 30px rgba(217, 4, 41, 0.2)', minHeight: '350px' }}>
            <img src="/logo.png" alt="SFC Logo" style={{ height: '120px', marginBottom: '20px', filter: 'brightness(0) invert(1)' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Authentic Flavors</h2>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Crafted with passion, served with love.</p>
            
            <div style={{
              marginTop: '30px',
              background: 'rgba(255,255,255,0.2)',
              padding: '10px 20px',
              borderRadius: '30px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🏆</span>
              Premium Quality Standard
            </div>
          </div>
          
          {/* Right Side: Content */}
          <div style={{ flex: '1 1 450px', padding: '20px' }}>
            <h4 style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '10px' }}>Our Journey</h4>
            <h2 style={{ marginBottom: '20px', fontSize: '2.8rem', color: '#111', lineHeight: '1.2' }}>Where Taste Meets Tradition</h2>
            
            <p style={{ marginBottom: '20px', fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
              Founded with a passion for great food and family values, SFC Family Restaurant has been serving delicious, heartwarming meals to our community. We pride ourselves on creating a warm, welcoming family dining atmosphere where memories are made over shared plates.
            </p>
            
            <p style={{ marginBottom: '30px', fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
              Our signature fried chicken is crafted using a closely-guarded secret blend of herbs and spices, ensuring it's perfectly crispy on the outside and tender on the inside. Whether it's our mouth-watering burgers, artisan pizzas, or refreshing mocktails, SFC delivers an exceptional culinary experience.
            </p>

            {/* Stats Row */}
            <div style={{ display: 'flex', gap: '30px', marginBottom: '40px' }}>
              <div>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: '0 0 5px 0' }}>70+</h3>
                <p style={{ margin: 0, color: '#666', fontWeight: '500' }}>Menu Dishes</p>
              </div>
              <div style={{ width: '2px', background: '#eee' }}></div>
              <div>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: '0 0 5px 0' }}>5k+</h3>
                <p style={{ margin: 0, color: '#666', fontWeight: '500' }}>Happy Customers</p>
              </div>
              <div style={{ width: '2px', background: '#eee' }}></div>
              <div>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: '0 0 5px 0' }}>#1</h3>
                <p style={{ margin: 0, color: '#666', fontWeight: '500' }}>Family Choice</p>
              </div>
            </div>

            <button onClick={() => navigate('/menu')} className="btn btn-primary" style={{ padding: '12px 30px', fontSize: '1.1rem' }}>
              Explore Our Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

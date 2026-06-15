import React from 'react';
import { Link } from 'react-router-dom';
import WhatsAppButton from '../components/WhatsAppButton';
import './Home.css';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content fade-in">
          <img src="/logo.png" alt="SFC Family Restaurant Logo" className="hero-logo mx-auto" />
          <h1 className="sr-only">SFC Family Restaurant</h1>
          <p className="tagline" style={{marginTop: '20px'}}>Where Taste Meets Tradition</p>
          <div className="hero-btns" style={{ flexWrap: 'wrap' }}>
            <Link to="/menu" className="btn btn-primary">View Menu</Link>
            <WhatsAppButton styleClass="btn" style={{backgroundColor: '#25D366', color: 'white', borderColor: '#25D366'}} />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section intro-section bg-light">
        <div className="container text-center">
          <h2 className="section-title">Welcome to SFC</h2>
          <div className="title-underline"></div>
          <p className="intro-text">
            Experience the finest culinary journey with our wide variety of dishes. From our secret recipe crispy fried chicken to mouth-watering pizzas and refreshing mocktails, we bring families together over great food and a warm, inviting atmosphere.
          </p>
        </div>
      </section>

      {/* Featured / Best Sellers */}
      <section className="section featured-section">
        <div className="container">
          <h2 className="section-title text-center">Our Best Sellers</h2>
          <div className="title-underline mx-auto"></div>
          
          <div className="featured-grid">
            <div className="featured-card">
              <img src="https://res.cloudinary.com/du3fvxchg/image/upload/v1781254579/images_kteh5m.jpg" alt="Fried Chicken" />
              <div className="featured-info">
                <h3>Classic Fried Chicken</h3>
                <p>Crispy outside, juicy inside.</p>
                <span className="price">₹199</span>
              </div>
            </div>
            
            <div className="featured-card">
              <img src="https://res.cloudinary.com/dbt4myzmh/image/upload/v1781254850/OIP.YiJtgruYuOoOfUi5gCF-BAHaHa_c3vv1v.webp" alt="Pizza" />
              <div className="featured-info">
                <h3>Chicken Supreme Pizza</h3>
                <p>Loaded with chicken and cheese.</p>
                <span className="price">₹299</span>
              </div>
            </div>
            
            <div className="featured-card">
              <img src="https://res.cloudinary.com/du3fvxchg/image/upload/v1781257032/fast-food-crispy-chicken-wingsbreadfrench-fries-and-pizza-on-wood-background-MY0CTT_vxxvp3.jpg" alt="Combo" />
              <div className="featured-info">
                <h3>Family Combo</h3>
                <p>8pc Chicken + 4 Burgers + 4 Cokes</p>
                <span className="price">₹899</span>
              </div>
            </div>
          </div>
          
          <div className="text-center" style={{marginTop: '40px'}}>
            <Link to="/menu" className="btn btn-primary">Explore Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section reviews-section bg-black text-center">
        <div className="container">
          <h2 className="section-title" style={{color: 'white'}}>Customer Reviews</h2>
          <div className="title-underline mx-auto"></div>
          
          <div className="reviews-grid">
            <div className="review-card">
              <p className="review-text">"The best fried chicken in town! The family combo is completely worth the price. Will visit again."</p>
              <h4 className="reviewer text-primary">- Rahul S.</h4>
            </div>
            <div className="review-card">
              <p className="review-text">"Excellent ambience and very polite staff. The blue curacao mocktail is a must-try!"</p>
              <h4 className="reviewer text-primary">- Priya M.</h4>
            </div>
            <div className="review-card">
              <p className="review-text">"Loved the pizzas and burgers. A perfect place for family dining with great quality food."</p>
              <h4 className="reviewer text-primary">- Amit K.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="section contact-banner text-center">
        <div className="container">
          <h2>Ready for a delicious meal?</h2>
          <p>Book your table now or contact us for more information.</p>
          <div className="hero-btns" style={{justifyContent: 'center', marginTop: '20px'}}>
            <Link to="/reservation" className="btn btn-primary">Reserve a Table</Link>
            <Link to="/contact" className="btn btn-black">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './Review.css';

const Review = () => {
  const { id } = useParams();
  const [reviews, setReviews] = useState([]);
  const [item, setItem] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch menu to find the specific item (since we don't have a GET /api/menu/:id yet)
        const itemRes = await axios.get('/api/menu');
        const foundItem = itemRes.data.find(x => x._id === id);
        setItem(foundItem);

        const reviewsRes = await axios.get(`/api/reviews/${id}`);
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
        fetchData();
    } else {
        setLoading(false);
    }
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      if (!userInfo || !userInfo.token) {
          setMessage('Please login to submit a review');
          return;
      }
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.post('/api/reviews', { menuItemId: id, rating, comment }, config);
      setMessage('Review submitted successfully!');
      setComment('');
      
      // Refresh reviews
      const reviewsRes = await axios.get(`/api/reviews/${id}`);
      setReviews(reviewsRes.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error submitting review');
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#ffc107' : '#e4e5e9', fontSize: '1.2rem' }}>★</span>
      );
    }
    return stars;
  };

  if (loading) return <div className="container" style={{marginTop: '100px'}}><h2>Loading...</h2></div>;

  if (!item && !id) {
      return (
          <div className="container" style={{marginTop: '100px', minHeight: '60vh'}}>
              <h2>Review Page</h2>
              <p>Please select an item from the <Link to="/menu">Menu</Link> to write a review.</p>
          </div>
      )
  }

  return (
    <div className="review-page container section" style={{marginTop: '80px', minHeight: '60vh'}}>
      <Link to="/menu" className="btn btn-outline" style={{marginBottom: '20px'}}>Back to Menu</Link>
      
      {item && (
        <div className="review-header">
            <h2>Reviews for {item.name}</h2>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <img src={item.imageUrl} alt={item.name} style={{width: '100px', borderRadius: '8px'}} />
                <div>
                    <h3>{item.name}</h3>
                    <div>{renderStars(item.averageRating)} ({item.numReviews} reviews)</div>
                </div>
            </div>
        </div>
      )}

      <hr style={{margin: '30px 0', borderTop: '1px solid #ccc'}} />

      <div className="review-content">
        <div className="review-list">
            <h3>Customer Reviews</h3>
            {reviews.length === 0 ? (
                <p>No reviews yet. Be the first to review!</p>
            ) : (
                reviews.map(review => (
                    <div key={review._id} className="review-card-item">
                        <div className="review-card-header">
                            <strong>{review.user?.name || 'Customer'}</strong>
                            <div>{renderStars(review.rating)}</div>
                        </div>
                        <p style={{marginTop: '10px'}}>{review.comment}</p>
                        <small style={{color: '#888'}}>{new Date(review.createdAt).toLocaleDateString()}</small>
                    </div>
                ))
            )}
        </div>

        <div className="review-form-container">
            <h3>Write a Customer Review</h3>
            {message && <div className="alert">{message}</div>}
            <form onSubmit={submitHandler} className="review-form">
                <div className="form-group">
                    <label>Rating</label>
                    <select value={rating} onChange={(e) => setRating(e.target.value)} required>
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very Good</option>
                        <option value="3">3 - Good</option>
                        <option value="2">2 - Fair</option>
                        <option value="1">1 - Poor</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Comment</label>
                    <textarea 
                        value={comment} 
                        onChange={(e) => setComment(e.target.value)} 
                        rows="4" 
                        required 
                        placeholder="Share your experience..."
                    ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Submit Review</button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Review;

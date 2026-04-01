import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquareQuote, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { user, token } = useAuth();
  
  const [formData, setFormData] = useState({ rating: 5, courtName: 'General', title: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data.success) setReviews(data.data);
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    if (!formData.title.trim()) {
      toast.error('Please add a title for the review');
      return;
    }
    
    if (!formData.text.trim()) {
      toast.error('Please add review text');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (data.success) {
        setFormData({ rating: 5, courtName: 'General', title: '', text: '' });
        toast.success('Review submitted successfully!');
        fetchReviews(); // Refresh the list
      } else {
        toast.error(data.error || 'Failed to submit review');
      }
    } catch (err) {
      toast.error('Network error - please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Player <span className="text-primary">Reviews</span></h1>
          <p className="text-muted-foreground font-medium max-w-2xl mx-auto text-lg">
            See what our community has to say about their experience at NetPlay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Submit Review Form */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/30 border border-border/50 rounded-3xl p-6 shadow-lg sticky top-32">
              <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <MessageSquareQuote className="text-primary" /> Write a Review
              </h3>
              
              {!user ? (
                <div className="text-center py-8 bg-background rounded-2xl border-2 border-dashed border-border/50">
                  <p className="text-muted-foreground font-bold mb-4">Please log in to submit a review.</p>
                  <Link to="/login" className="bg-primary text-primary-foreground font-bold px-6 py-2 rounded-xl inline-block hover:bg-accent transition-colors">
                    Log In
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Court Visited</label>
                    <select 
                      value={formData.courtName}
                      onChange={(e) => setFormData({...formData, courtName: e.target.value})}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary"
                    >
                      <option value="General">General Facility</option>
                      <option value="Elite Center Court 1">Elite Center Court 1</option>
                      <option value="Elite Center Court 2">Elite Center Court 2</option>
                      <option value="Heritage Wooden Court 3">Heritage Wooden Court 3</option>
                      <option value="Heritage Wooden Court 4">Heritage Wooden Court 4</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({...formData, rating: star})}
                          className="focus:outline-none"
                        >
                          <Star size={28} className={star <= formData.rating ? "text-yellow-500 fill-yellow-500 scale-110 transition-transform" : "text-border hover:text-yellow-500/50 transition-colors"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Review Title</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Great experience!"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Your Experience</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="How was the court quality? Staff behavior?"
                      value={formData.text}
                      onChange={(e) => setFormData({...formData, text: e.target.value})}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary text-primary-foreground font-black py-4 rounded-xl hover:bg-accent transition-all shadow-lg hover:shadow-primary/20 mt-4 disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Post Review'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-border/50">
                <MessageSquareQuote size={48} className="text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-foreground mb-2">No reviews yet</h3>
                <p className="text-muted-foreground">Be the first to share your experience!</p>
              </div>
            ) : (
              reviews.map((review, idx) => (
                <motion.div 
                  key={review._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-secondary/20 border border-border/30 rounded-3xl p-6 sm:p-8 flex gap-6 hover:border-primary/30 transition-colors"
                >
                  <div className="hidden sm:block">
                    <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center border border-primary/30">
                      <User size={24} />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <h4 className="font-black text-lg">{review.title || 'Untitled Review'}</h4>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{review.user?.name || 'Anonymous User'} • {new Date(review.createdAt).toLocaleDateString()} • {review.courtName}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-background px-2 py-1 rounded-md w-max border border-border/50">
                         {Array.from({ length: 5 }).map((_, i) => (
                           <Star key={i} size={14} className={i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"} />
                         ))}
                      </div>
                    </div>
                    
                    <p className="text-foreground font-medium leading-relaxed">
                      "{review.text}"
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Reviews;

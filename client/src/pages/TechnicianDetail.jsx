import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Star, Wrench, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
import { fetchListingById } from '../services/listingService';
import { fetchReviewsByTech, submitReview } from '../services/reviewService';
import { sendMessage } from '../services/messageService';
import { useAuth } from '../context/AuthContext';

export default function TechnicianDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [submittingMessage, setSubmittingMessage] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [listingRes, reviewsRes] = await Promise.all([
        fetchListingById(id),
        fetchReviewsByTech(id),
      ]);
      if (listingRes.data.success) setListing(listingRes.data.data);
      if (reviewsRes.data.success) setReviews(reviewsRes.data.data);
    } catch (err) {
      toast.error('Failed to load technician details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await submitReview(id, { rating: reviewRating, comment: reviewComment });
      if (res.data.success) {
        toast.success('Review submitted!');
        setShowReviewForm(false);
        setReviewComment('');
        setReviewRating(5);
        loadData();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    if (!messageText.trim()) return;
    setSubmittingMessage(true);
    try {
      const res = await sendMessage(id, messageText.trim());
      if (res.data.success) {
        toast.success('Message sent!');
        setMessageText('');
        setShowMessageForm(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send message');
    } finally {
      setSubmittingMessage(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-8" />
          <div className="h-32 bg-gray-200 rounded mb-6" />
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-center">
        <p className="text-gray-500">Technician not found.</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto px-4 py-10">
      {/* Listing Header */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{listing.techName}</h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${listing.availability ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {listing.availability ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{listing.zipCode}</span>
              <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{listing.phone}</span>
              <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{listing.email}</span>
            </div>
            <p className="text-gray-600 mb-4">{listing.bio}</p>
            <div className="flex items-center gap-1 text-yellow-500 mb-4">
              <Star className="w-5 h-5 fill-yellow-500" />
              <span className="font-semibold text-gray-700">{listing.averageRating > 0 ? listing.averageRating.toFixed(1) : 'New'}</span>
              <span className="text-gray-400 text-sm">({listing.reviewCount} reviews)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {listing.applianceCategories?.map((cat) => (
                <span key={cat._id} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5" />{cat.name}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowMessageForm(!showMessageForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5" />
            Send Message
          </button>
        </div>
      </div>

      {/* Message Form */}
      {showMessageForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Send a message to {listing.techName}</h3>
          <form onSubmit={handleSendMessage}>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Describe your repair issue..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
            />
            <div className="flex gap-3">
              <button type="submit" disabled={submittingMessage} className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50">
                {submittingMessage ? 'Sending...' : 'Send'}
              </button>
              <button type="button" onClick={() => setShowMessageForm(false)} className="text-gray-500 hover:text-gray-700 transition-colors">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Reviews Section */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Reviews</h2>
          {!showReviewForm && (
            <button onClick={() => { if (!user) navigate('/auth'); else setShowReviewForm(true); }} className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              Write Review
            </button>
          )}
        </div>

        {showReviewForm && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmitReview} className="border border-gray-200 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button type="button" key={star} onClick={() => setReviewRating(star)} className="text-yellow-500">
                  <Star className={`w-6 h-6 ${star <= reviewRating ? 'fill-yellow-500' : ''}`} />
                </button>
              ))}
            </div>
            <textarea value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your experience (optional)" rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3" />
            <div className="flex gap-3">
              <button type="submit" disabled={submittingReview} className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50">
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
              <button type="button" onClick={() => setShowReviewForm(false)} className="text-gray-500 hover:text-gray-700 transition-colors">Cancel</button>
            </div>
          </motion.form>
        )}

        {reviews.length === 0 ? (
          <p className="text-gray-400 text-center py-6">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review._id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{review.userId?.name || 'Anonymous'}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                {review.comment && <p className="text-gray-600 text-sm">{review.comment}</p>}
                <p className="text-gray-400 text-xs mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

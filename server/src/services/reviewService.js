import mongoose from 'mongoose';
import Review from '../models/Review.js';
import TechnicianListing from '../models/TechnicianListing.js';

export async function getReviewsByTech(techId) {
  return Review.find({ technicianId: techId })
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });
}

export async function createReview({ userId, techId, rating, comment }) {
  const review = await Review.create({
    userId,
    technicianId: techId,
    rating,
    comment: comment || '',
  });
  await recalculateRating(techId);
  return review.populate('userId', 'name email');
}

export async function updateReview(id, { rating, comment }) {
  const review = await Review.findByIdAndUpdate(id, { rating, comment }, { new: true, runValidators: true })
    .populate('userId', 'name email');
  if (!review) {
    const err = new Error('Review not found');
    err.statusCode = 404;
    throw err;
  }
  await recalculateRating(review.technicianId);
  return review;
}

export async function deleteReview(id) {
  const review = await Review.findByIdAndDelete(id);
  if (!review) {
    const err = new Error('Review not found');
    err.statusCode = 404;
    throw err;
  }
  await recalculateRating(review.technicianId);
  return review;
}

export async function getAllReviews() {
  return Review.find()
    .populate('userId', 'name email')
    .populate('technicianId', 'techName email')
    .sort({ createdAt: -1 });
}

async function recalculateRating(techId) {
  const result = await Review.aggregate([
    { $match: { technicianId: new mongoose.Types.ObjectId(techId) } },
    { $group: { _id: '$technicianId', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (result.length > 0) {
    const { avgRating, count } = result[0];
    await TechnicianListing.findByIdAndUpdate(techId, {
      averageRating: Math.round(avgRating * 10) / 10,
      reviewCount: count,
    });
  } else {
    await TechnicianListing.findByIdAndUpdate(techId, {
      averageRating: 0,
      reviewCount: 0,
    });
  }
}

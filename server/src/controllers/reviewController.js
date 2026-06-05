import * as reviewService from '../services/reviewService.js';

export async function getByTech(req, res) {
  const reviews = await reviewService.getReviewsByTech(req.params.techId);
  res.json({ success: true, data: reviews });
}

export async function create(req, res) {
  const { rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5', statusCode: 400 });
  }
  try {
    const review = await reviewService.createReview({
      userId: req.user.id,
      techId: req.params.techId,
      rating,
      comment,
    });
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, error: 'You have already reviewed this technician', statusCode: 400 });
    }
    throw err;
  }
}

export async function update(req, res) {
  const review = await reviewService.updateReview(req.params.id, req.body);
  res.json({ success: true, data: review });
}

export async function remove(req, res) {
  await reviewService.deleteReview(req.params.id);
  res.json({ success: true, data: { message: 'Review deleted' } });
}

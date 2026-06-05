import * as listingService from '../services/listingService.js';
import * as reviewService from '../services/reviewService.js';

export async function getListingsByStatus(req, res) {
  const { status } = req.query;
  if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ success: false, error: 'Valid status query param required (pending|approved|rejected)', statusCode: 400 });
  }
  const listings = await listingService.getListingsByStatus(status);
  res.json({ success: true, data: listings });
}

export async function updateListingStatus(req, res) {
  const { status } = req.body;
  if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ success: false, error: 'Valid status required (pending|approved|rejected)', statusCode: 400 });
  }
  const listing = await listingService.updateListingStatus(req.params.id, status);
  res.json({ success: true, data: listing });
}

export async function getAllReviews(req, res) {
  const reviews = await reviewService.getAllReviews();
  res.json({ success: true, data: reviews });
}

export async function getStats(req, res) {
  // Placeholder stats endpoint
  res.json({ success: true, data: { message: 'Stats endpoint ready' } });
}

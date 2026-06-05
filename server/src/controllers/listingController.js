import * as listingService from '../services/listingService.js';

export async function getAll(req, res) {
  const { zipCode, categoryId } = req.query;
  const listings = await listingService.getApprovedListings({ zipCode, categoryId });
  res.json({ success: true, data: listings });
}

export async function getById(req, res) {
  const listing = await listingService.getListingById(req.params.id);
  res.json({ success: true, data: listing });
}

export async function create(req, res) {
  const { techName, phone, email, bio, zipCode, applianceCategories } = req.body;
  if (!techName || !phone || !email || !zipCode) {
    return res.status(400).json({ success: false, error: 'techName, phone, email, and zipCode are required', statusCode: 400 });
  }
  const listing = await listingService.createListing({ techName, phone, email, bio, zipCode, applianceCategories });
  res.status(201).json({ success: true, data: listing });
}

export async function update(req, res) {
  const listing = await listingService.updateListing(req.params.id, req.body);
  res.json({ success: true, data: listing });
}

export async function remove(req, res) {
  await listingService.deleteListing(req.params.id);
  res.json({ success: true, data: { message: 'Listing deleted' } });
}

export async function claimListing(req, res) {
  const listing = await listingService.claimListing(req.params.id, req.user.id);
  res.json({ success: true, data: listing });
}

export async function createMyListing(req, res) {
  const { techName, phone, email, zipCode } = req.body;
  if (!techName || !phone || !email || !zipCode) {
    return res.status(400).json({ success: false, error: 'techName, phone, email, and zipCode are required', statusCode: 400 });
  }
  const listing = await listingService.createMyListing(req.user.id, req.body);
  res.status(201).json({ success: true, data: listing });
}

export async function getMyListing(req, res) {
  const listing = await listingService.getMyListing(req.user.id);
  res.json({ success: true, data: listing });
}

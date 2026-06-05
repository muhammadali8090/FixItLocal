import TechnicianListing from '../models/TechnicianListing.js';

export async function getApprovedListings({ zipCode, categoryId }) {
  const filter = { status: 'approved' };
  if (zipCode) filter.zipCode = zipCode;
  if (categoryId) filter.applianceCategories = categoryId;
  return TechnicianListing.find(filter)
    .populate('applianceCategories')
    .sort({ averageRating: -1, reviewCount: -1, createdAt: -1 });
}

export async function getListingById(id) {
  const listing = await TechnicianListing.findById(id)
    .populate('applianceCategories');
  if (!listing) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  return listing;
}

export async function createListing(data) {
  return TechnicianListing.create({
    techName: data.techName,
    phone: data.phone,
    email: data.email,
    bio: data.bio || '',
    zipCode: data.zipCode,
    applianceCategories: data.applianceCategories || [],
    status: 'pending',
  });
}

export async function createMyListing(userId, data) {
  const existing = await TechnicianListing.findOne({ userId });
  if (existing) {
    const err = new Error('You already have a listing');
    err.statusCode = 400;
    throw err;
  }
  return TechnicianListing.create({
    techName: data.techName,
    phone: data.phone,
    email: data.email,
    bio: data.bio || '',
    zipCode: data.zipCode,
    applianceCategories: data.applianceCategories || [],
    availability: data.availability !== undefined ? data.availability : true,
    status: 'pending',
    userId,
  });
}

export async function getMyListing(userId) {
  return TechnicianListing.findOne({ userId })
    .populate('applianceCategories');
}

export async function claimListing(id, userId) {
  const listing = await TechnicianListing.findById(id);
  if (!listing) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  if (listing.userId) {
    const err = new Error('Listing already claimed');
    err.statusCode = 400;
    throw err;
  }
  listing.userId = userId;
  await listing.save();
  return listing.populate('applianceCategories');
}

export async function updateListing(id, data) {
  const updated = await TechnicianListing.findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate('applianceCategories');
  if (!updated) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  return updated;
}

export async function deleteListing(id) {
  const deleted = await TechnicianListing.findByIdAndDelete(id);
  if (!deleted) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  return deleted;
}

export async function getListingsByStatus(status) {
  return TechnicianListing.find({ status })
    .populate('applianceCategories')
    .sort({ createdAt: -1 });
}

export async function updateListingStatus(id, status) {
  const updated = await TechnicianListing.findByIdAndUpdate(id, { status }, { new: true })
    .populate('applianceCategories');
  if (!updated) {
    const err = new Error('Listing not found');
    err.statusCode = 404;
    throw err;
  }
  return updated;
}

export const DEMO_TECHNICIANS = [
  {
    techName: 'Rajesh Kumar',
    phone: '9876543210',
    email: 'rajesh@example.com',
    bio: '10+ years of experience repairing refrigerators and AC units. Certified and reliable.',
    zipCode: '110001',
    applianceCategories: [], // will be set during seed
    status: 'approved',
    availability: true,
  },
  {
    techName: 'Priya Sharma',
    phone: '9123456789',
    email: 'priya@example.com',
    bio: 'Specialist in washing machines and dishwashers. Fast, affordable, and professional.',
    zipCode: '400001',
    applianceCategories: [],
    status: 'approved',
    availability: true,
  },
  {
    techName: 'Amit Patel',
    phone: '9988776655',
    email: 'amit@example.com',
    bio: 'Expert oven and refrigerator repair technician with 8 years of field experience.',
    zipCode: '560001',
    applianceCategories: [],
    status: 'approved',
    availability: false,
  },
];

export async function seedTechnicians(categoryIds) {
  const count = await TechnicianListing.countDocuments();
  if (count > 0) return;
  const techs = DEMO_TECHNICIANS.map((t, i) => {
    const cats = [];
    if (i === 0) cats.push(categoryIds[0], categoryIds[1]); // fridge, ac
    if (i === 1) cats.push(categoryIds[2], categoryIds[3]); // washing, dishwasher
    if (i === 2) cats.push(categoryIds[0], categoryIds[4]); // fridge, oven
    return { ...t, applianceCategories: cats };
  });
  await TechnicianListing.insertMany(techs);
}

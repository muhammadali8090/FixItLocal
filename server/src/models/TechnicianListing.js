import mongoose from 'mongoose';

const technicianListingSchema = new mongoose.Schema(
  {
    techName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    bio: { type: String, default: '', trim: true },
    zipCode: { type: String, required: true, trim: true },
    applianceCategories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ApplianceCategory' }],
    availability: { type: Boolean, default: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('TechnicianListing', technicianListingSchema);

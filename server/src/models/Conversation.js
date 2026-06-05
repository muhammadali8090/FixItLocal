import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    technicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'TechnicianListing', required: true },
    lastMessage: { type: String, default: '' },
  },
  { timestamps: true }
);

conversationSchema.index({ userId: 1, technicianId: 1 }, { unique: true });

export default mongoose.model('Conversation', conversationSchema);

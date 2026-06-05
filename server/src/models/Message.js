import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    conversationId: { type: String, required: true, index: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    senderType: { type: String, enum: ['homeowner', 'technician', 'system'], default: 'homeowner' },
    recipientTechId: { type: mongoose.Schema.Types.ObjectId, ref: 'TechnicianListing', required: true },
    content: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Message', messageSchema);

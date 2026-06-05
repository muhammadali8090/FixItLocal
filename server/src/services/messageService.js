import Message from '../models/Message.js';
import Conversation from '../models/Conversation.js';

export async function getConversations(userId) {
  return Conversation.find({ userId })
    .populate('technicianId', 'techName email phone zipCode')
    .populate('userId', 'name email')
    .sort({ updatedAt: -1 });
}

export async function getConversationsForTechnician(technicianId) {
  return Conversation.find({ technicianId })
    .populate('technicianId', 'techName email phone zipCode')
    .populate('userId', 'name email')
    .sort({ updatedAt: -1 });
}

export async function getMessages(conversationId) {
  return Message.find({ conversationId }).sort({ createdAt: 1 });
}

export async function sendMessage({ userId, techId, content }) {
  const conversationId = `${userId}_${techId}`;

  const message = await Message.create({
    conversationId,
    senderId: userId,
    senderType: 'homeowner',
    recipientTechId: techId,
    content,
  });

  await Conversation.updateOne(
    { userId, technicianId: techId },
    { $set: { userId, technicianId: techId, lastMessage: content } },
    { upsert: true }
  );

  return message;
}

export async function sendTechnicianMessage({ technicianUserId, techListingId, homeownerUserId, content }) {
  const conversationId = `${homeownerUserId}_${techListingId}`;

  const message = await Message.create({
    conversationId,
    senderId: technicianUserId,
    senderType: 'technician',
    recipientTechId: techListingId,
    content,
  });

  await Conversation.updateOne(
    { userId: homeownerUserId, technicianId: techListingId },
    { $set: { userId: homeownerUserId, technicianId: techListingId, lastMessage: content } },
    { upsert: true }
  );

  return message;
}

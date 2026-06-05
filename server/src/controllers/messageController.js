import * as messageService from '../services/messageService.js';
import TechnicianListing from '../models/TechnicianListing.js';

async function getTechnicianListing(userId) {
  return TechnicianListing.findOne({ userId });
}

export async function getConversations(req, res) {
  if (req.user.role === 'technician') {
    const listing = await getTechnicianListing(req.user.id);
    if (!listing) {
      return res.json({ success: true, data: [] });
    }
    const conversations = await messageService.getConversationsForTechnician(listing._id);
    return res.json({ success: true, data: conversations });
  }
  const conversations = await messageService.getConversations(req.user.id);
  res.json({ success: true, data: conversations });
}

export async function getMessages(req, res) {
  const { techId } = req.params;
  let conversationId;

  if (req.user.role === 'technician') {
    const listing = await getTechnicianListing(req.user.id);
    if (!listing) {
      return res.json({ success: true, data: [] });
    }
    conversationId = `${techId}_${listing._id}`;
  } else {
    conversationId = `${req.user.id}_${techId}`;
  }

  const messages = await messageService.getMessages(conversationId);
  res.json({ success: true, data: messages });
}

export async function sendMessage(req, res) {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ success: false, error: 'Message content is required', statusCode: 400 });
  }

  if (req.user.role === 'technician') {
    const listing = await getTechnicianListing(req.user.id);
    if (!listing) {
      return res.status(400).json({ success: false, error: 'No listing found for this technician', statusCode: 400 });
    }
    const message = await messageService.sendTechnicianMessage({
      technicianUserId: req.user.id,
      techListingId: listing._id,
      homeownerUserId: req.params.techId,
      content,
    });
    return res.status(201).json({ success: true, data: message });
  }

  const message = await messageService.sendMessage({
    userId: req.user.id,
    techId: req.params.techId,
    content,
  });
  res.status(201).json({ success: true, data: message });
}

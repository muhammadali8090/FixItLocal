import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  User, Wrench, MapPin, ToggleLeft, ToggleRight, MessageCircle,
  Send, SearchX, CheckCircle, Clock, ShieldAlert, BadgeCheck, Link,
  PlusCircle, FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchMyListing, claimListing, updateMyListing, createMyListing } from '../services/listingService';
import { fetchConversations, fetchMessages, sendMessage } from '../services/messageService';
import { fetchCategories } from '../services/categoryService';

export default function TechnicianDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('listing');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
          <Wrench className="w-7 h-7 text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Technician Dashboard</h1>
          <p className="text-gray-500 text-sm">{user?.email} &middot; Technician</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        <button
          onClick={() => setTab('listing')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'listing' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <Wrench className="w-4 h-4" />My Listing
        </button>
        <button
          onClick={() => setTab('messages')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'messages' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <MessageCircle className="w-4 h-4" />My Messages
        </button>
      </div>

      {tab === 'listing' && <ListingTab />}
      {tab === 'messages' && <MessagesTab />}
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   Listing Tab
   ──────────────────────────────────────────────────────────────────────────── */

function ListingTab() {
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claimId, setClaimId] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [toggling, setToggling] = useState(false);

  // Create listing form state
  const [createMode, setCreateMode] = useState(true); // true = create form, false = claim form
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [createForm, setCreateForm] = useState({
    techName: user?.name || '',
    phone: '',
    email: user?.email || '',
    bio: '',
    zipCode: '',
    applianceCategories: [],
    availability: true,
  });
  const [submittingCreate, setSubmittingCreate] = useState(false);

  const loadListing = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetchMyListing(token);
      if (res.data.success) {
        setListing(res.data.data);
      }
    } catch (err) {
      toast.error('Failed to load listing');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    setLoadingCategories(true);
    try {
      const res = await fetchCategories();
      if (res.data.success) setCategories(res.data.data);
    } catch {
      // ignore
    } finally {
      setLoadingCategories(false);
    }
  }, []);

  useEffect(() => {
    loadListing();
  }, [loadListing]);

  useEffect(() => {
    if (!listing && createMode) {
      loadCategories();
    }
  }, [listing, createMode, loadCategories]);

  const handleClaim = async (e) => {
    e.preventDefault();
    if (!claimId.trim()) return;
    setClaiming(true);
    try {
      const token = localStorage.getItem('token');
      const res = await claimListing(claimId.trim(), token);
      if (res.data.success) {
        toast.success('Listing claimed!');
        setListing(res.data.data);
        setClaimId('');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to claim listing');
    } finally {
      setClaiming(false);
    }
  };

  const handleToggleAvailability = async () => {
    if (!listing) return;
    setToggling(true);
    try {
      const token = localStorage.getItem('token');
      const newAvail = !listing.availability;
      const res = await updateMyListing(listing._id, { availability: newAvail }, token);
      if (res.data.success) {
        setListing((prev) => ({ ...prev, availability: newAvail }));
        toast.success(newAvail ? 'You are now available' : 'You are now unavailable');
      }
    } catch (err) {
      toast.error('Failed to update availability');
    } finally {
      setToggling(false);
    }
  };

  const handleCreateChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCreateForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const toggleCategory = (catId) => {
    setCreateForm((prev) => ({
      ...prev,
      applianceCategories: prev.applianceCategories.includes(catId)
        ? prev.applianceCategories.filter((id) => id !== catId)
        : [...prev.applianceCategories, catId],
    }));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setSubmittingCreate(true);
    try {
      const token = localStorage.getItem('token');
      const res = await createMyListing(createForm, token);
      if (res.data.success) {
        toast.success('Listing submitted for review! It will appear once approved.');
        setListing(res.data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create listing');
    } finally {
      setSubmittingCreate(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <p className="text-gray-500">Loading listing...</p>
      </div>
    );
  }

  // No listing linked — show create / claim toggle
  if (!listing) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-md p-8 max-w-2xl mx-auto"
      >
        {/* Toggle between Create and Claim */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6 w-fit mx-auto">
          <button
            onClick={() => setCreateMode(true)}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
              createMode ? 'bg-white shadow text-green-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Create New Listing
          </button>
          <button
            onClick={() => setCreateMode(false)}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
              !createMode ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Link className="w-4 h-4" />
            Claim Existing Listing
          </button>
        </div>

        {/* CREATE FORM */}
        {createMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-center mb-6">
              <FileText className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-gray-900">Create Your Listing</h2>
              <p className="text-gray-500 text-sm mt-1">Fill in your details to get listed on FixItLocal</p>
            </div>
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="techName"
                  value={createForm.techName}
                  onChange={handleCreateChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={createForm.phone}
                    onChange={handleCreateChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={createForm.email}
                    onChange={handleCreateChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code *</label>
                <input
                  type="text"
                  name="zipCode"
                  value={createForm.zipCode}
                  onChange={handleCreateChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  name="bio"
                  value={createForm.bio}
                  onChange={handleCreateChange}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Tell us about your experience..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Appliance Categories</label>
                {loadingCategories ? (
                  <p className="text-gray-400 text-sm">Loading categories...</p>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {categories.map((cat) => (
                      <label key={cat._id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={createForm.applianceCategories.includes(cat._id)}
                          onChange={() => toggleCategory(cat._id)}
                          className="rounded text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="availability"
                    checked={createForm.availability}
                    onChange={handleCreateChange}
                    className="rounded text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Available for work</span>
                </label>
              </div>
              <button
                type="submit"
                disabled={submittingCreate}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {submittingCreate ? 'Submitting...' : 'Submit for Review'}
              </button>
            </form>
          </motion.div>
        )}

        {/* CLAIM FORM */}
        {!createMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-center mb-6">
              <Link className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-gray-900">Claim Your Listing</h2>
              <p className="text-gray-500 text-sm mt-1">If you have an approved listing, enter its ID below to link it to your account.</p>
            </div>
            <form onSubmit={handleClaim} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Listing ID</label>
                <input
                  type="text"
                  value={claimId}
                  onChange={(e) => setClaimId(e.target.value)}
                  required
                  placeholder="e.g. 60f7c..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={claiming}
                className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {claiming ? 'Claiming...' : 'Claim Listing'}
              </button>
            </form>
          </motion.div>
        )}
      </motion.div>
    );
  }

  // Listing found — show details
  const statusBadge = () => {
    switch (listing.status) {
      case 'approved': return <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full"><CheckCircle className="w-3 h-3" /> Approved</span>;
      case 'pending': return <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full"><Clock className="w-3 h-3" /> Pending</span>;
      case 'rejected': return <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full"><ShieldAlert className="w-3 h-3" /> Rejected</span>;
      default: return null;
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-md p-8">
      {/* Pending approval banner */}
      {listing.status === 'pending' && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-center gap-3">
          <Clock className="w-5 h-5 text-yellow-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-yellow-800">Pending Admin Approval</p>
            <p className="text-xs text-yellow-700 mt-0.5">Your listing is under review. It will be visible to customers once approved.</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{listing.techName}</h2>
              <p className="text-gray-500 text-sm">{listing.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-2">
            {statusBadge()}
            <span className="inline-flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="w-3 h-3" /> {listing.zipCode}
            </span>
          </div>
        </div>
        <button
          onClick={handleToggleAvailability}
          disabled={toggling}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            listing.availability
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {listing.availability ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
          {listing.availability ? 'Available' : 'Unavailable'}
        </button>
      </div>

      {listing.bio && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-1">Bio</h3>
          <p className="text-gray-600 text-sm">{listing.bio}</p>
        </div>
      )}

      {listing.applianceCategories && listing.applianceCategories.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Appliance Categories</h3>
          <div className="flex flex-wrap gap-2">
            {listing.applianceCategories.map((cat) => (
              <span key={cat._id} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">{listing.reviewCount}</p>
          <p className="text-xs text-gray-500">Reviews</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-500">{listing.averageRating?.toFixed(1) || '0.0'}</p>
          <p className="text-xs text-gray-500">Avg Rating</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">{listing.phone}</p>
          <p className="text-xs text-gray-500">Phone</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">
            <BadgeCheck className="w-6 h-6 inline text-blue-600" />
          </p>
          <p className="text-xs text-gray-500">Listed</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   Messages Tab
   ──────────────────────────────────────────────────────────────────────────── */

function MessagesTab() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const intervalRef = useRef(null);

  const loadConversations = useCallback(async () => {
    try {
      const res = await fetchConversations();
      if (res.data.success) {
        setConversations(res.data.data);
        if (res.data.data.length > 0 && !selectedUserId) {
          setSelectedUserId(res.data.data[0].userId?._id);
        }
      }
    } catch (err) {
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  }, [selectedUserId]);

  const loadMessages = useCallback(async (userId) => {
    try {
      // For technician, the route param is the homeowner's userId
      const res = await fetchMessages(userId);
      if (res.data.success) setMessages(res.data.data);
    } catch (err) {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, []); // eslint-disable-line

  useEffect(() => {
    if (selectedUserId) {
      loadMessages(selectedUserId);
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => loadMessages(selectedUserId), 5000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [selectedUserId, loadMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !selectedUserId) return;
    try {
      // For technician, the route param is the homeowner's userId
      const res = await sendMessage(selectedUserId, newMsg.trim());
      if (res.data.success) {
        setMessages((prev) => [...prev, res.data.data]);
        setNewMsg('');
        loadConversations();
      }
    } catch (err) {
      toast.error('Failed to send message');
    }
  };

  const selectedConv = conversations.find((c) => c.userId?._id === selectedUserId);
  const homeownerName = selectedConv?.userId?.name || 'Homeowner';

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <p className="text-gray-500">Loading messages...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      {conversations.length === 0 ? (
        <div className="text-center py-20">
          <SearchX className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No conversations yet</h2>
          <p className="text-gray-500">Homeowners will message you from your listing page.</p>
        </div>
      ) : (
        <div className="flex h-[600px] overflow-hidden">
          {/* Sidebar */}
          <div className="w-72 border-r border-gray-100 overflow-y-auto flex-shrink-0">
            {conversations.map((conv) => (
              <button
                key={conv._id}
                onClick={() => setSelectedUserId(conv.userId?._id)}
                className={`w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                  selectedUserId === conv.userId?._id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{conv.userId?.name || 'Homeowner'}</p>
                    <p className="text-xs text-gray-400 truncate">{conv.lastMessage || 'No messages'}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-900">{homeownerName}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.length === 0 && (
                <p className="text-gray-400 text-center py-10">Send a message to start the conversation.</p>
              )}
              {messages.map((msg) => {
                const isMine = msg.senderType === 'technician';
                return (
                  <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${isMine ? 'bg-green-600 text-white rounded-br-md' : 'bg-white text-gray-900 rounded-bl-md shadow-sm border border-gray-100'}`}>
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSend} className="p-4 border-t border-gray-100 flex gap-3">
              <input
                type="text"
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button type="submit" disabled={!newMsg.trim()} className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

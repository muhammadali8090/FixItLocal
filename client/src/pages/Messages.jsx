import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { MessageCircle, Send, User, SearchX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchConversations, fetchMessages, sendMessage } from '../services/messageService';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedTechId, setSelectedTechId] = useState(null);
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
        if (res.data.data.length > 0 && !selectedTechId) {
          setSelectedTechId(res.data.data[0].technicianId._id);
        }
      }
    } catch (err) {
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  }, [selectedTechId]);

  const loadMessages = useCallback(async (techId) => {
    try {
      const res = await fetchMessages(techId);
      if (res.data.success) setMessages(res.data.data);
    } catch (err) {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, []); // eslint-disable-line

  useEffect(() => {
    if (selectedTechId) {
      loadMessages(selectedTechId);
      // Poll every 5 seconds
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => loadMessages(selectedTechId), 5000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [selectedTechId, loadMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !selectedTechId) return;
    try {
      const res = await sendMessage(selectedTechId, newMsg.trim());
      if (res.data.success) {
        setMessages((prev) => [...prev, res.data.data]);
        setNewMsg('');
        loadConversations();
      }
    } catch (err) {
      toast.error('Failed to send message');
    }
  };

  const selectedConv = conversations.find((c) => c.technicianId?._id === selectedTechId);
  const techName = selectedConv?.technicianId?.techName || 'Technician';

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <p className="text-gray-500">Loading messages...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Messages</h1>

      {conversations.length === 0 ? (
        <div className="text-center py-20">
          <SearchX className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No conversations yet</h2>
          <p className="text-gray-500">Message a technician from their profile to start a conversation.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md flex h-[600px] overflow-hidden">
          {/* Sidebar */}
          <div className="w-72 border-r border-gray-100 overflow-y-auto flex-shrink-0">
            {conversations.map((conv) => (
              <button
                key={conv._id}
                onClick={() => setSelectedTechId(conv.technicianId._id)}
                className={`w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                  selectedTechId === conv.technicianId._id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{conv.technicianId?.techName}</p>
                    <p className="text-xs text-gray-400 truncate">{conv.lastMessage || 'No messages'}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-900">{techName}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.length === 0 && (
                <p className="text-gray-400 text-center py-10">Send a message to start the conversation.</p>
              )}
              {messages.map((msg) => {
                const isMine = msg.senderId === user?.id || (msg.senderType === 'homeowner' && msg.senderId === user?.id);
                return (
                  <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${isMine ? 'bg-blue-600 text-white rounded-br-md' : 'bg-white text-gray-900 rounded-bl-md shadow-sm border border-gray-100'}`}>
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
    </motion.div>
  );
}

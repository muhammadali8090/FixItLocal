import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, MessageCircle, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchConversations } from '../services/messageService';
import { fetchAllReviews } from '../services/reviewService';

export default function HomeownerDashboard() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [convRes] = await Promise.all([
          fetchConversations().catch(() => ({ data: { data: [] } })),
        ]);
        if (convRes.data.success) setConversations(convRes.data.data);
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Account Info */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
            <User className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full">Homeowner</span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Link to="/dashboard/messages" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow group">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Messages</h3>
          </div>
          <p className="text-gray-500 text-sm">
            {conversations.length > 0
              ? `${conversations.length} conversation${conversations.length > 1 ? 's' : ''}`
              : 'No conversations yet'}
          </p>
        </Link>

        <Link to="/search" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow group">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Find Technicians</h3>
          </div>
          <p className="text-gray-500 text-sm">Search for repair technicians in your area</p>
        </Link>
      </div>
    </motion.div>
  );
}

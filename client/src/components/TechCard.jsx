import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Wrench } from 'lucide-react';

export default function TechCard({ listing }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl shadow-md p-6 border border-gray-100"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{listing.techName}</h3>
          <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{listing.zipCode}</span>
          </div>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
            listing.availability ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {listing.availability ? 'Available' : 'Unavailable'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {listing.applianceCategories?.map((cat) => (
          <span
            key={cat._id}
            className="px-2 py-0.5 text-xs bg-blue-50 text-blue-700 rounded-full"
          >
            <Wrench className="w-3 h-3 inline mr-1" />
            {cat.name}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-semibold text-gray-700">
            {listing.averageRating > 0 ? listing.averageRating.toFixed(1) : 'New'}
          </span>
          <span className="text-xs text-gray-400">({listing.reviewCount})</span>
        </div>
        <Link
          to={`/listings/${listing._id}`}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          View Profile →
        </Link>
      </div>
    </motion.div>
  );
}

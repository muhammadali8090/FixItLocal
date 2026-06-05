import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { fetchListings } from '../services/listingService';
import TechCard from '../components/TechCard';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const zip = searchParams.get('zip') || '';
  const category = searchParams.get('category') || '';
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (zip) params.zipCode = zip;
    if (category) params.categoryId = category;
    fetchListings(params)
      .then((res) => {
        if (res.data.success) setListings(res.data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [zip, category]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto px-4 py-10"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
        <p className="text-gray-500 mt-1">
          {zip && category
            ? `Results for "${zip}" in selected category`
            : zip
            ? `Results for zip code "${zip}"`
            : category
            ? 'Results for selected category'
            : 'All available technicians'}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md p-6 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-2/3 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
              <div className="flex gap-2 mb-4">
                <div className="h-5 bg-gray-200 rounded-full w-16" />
                <div className="h-5 bg-gray-200 rounded-full w-20" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-16" />
                <div className="h-4 bg-gray-200 rounded w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-20">
          <SearchX className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No technicians found</h2>
          <p className="text-gray-500">Try adjusting your search criteria or browse all available techs.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <TechCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

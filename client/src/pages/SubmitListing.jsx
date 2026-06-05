import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { CheckCircle, Wrench } from 'lucide-react';
import { submitListing } from '../services/listingService';
import { fetchCategories } from '../services/categoryService';

export default function SubmitListing() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    techName: '', phone: '', email: '', bio: '', zipCode: '',
    applianceCategories: [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories()
      .then((res) => { if (res.data.success) setCategories(res.data.data); })
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleCategory = (catId) => {
    setForm((prev) => ({
      ...prev,
      applianceCategories: prev.applianceCategories.includes(catId)
        ? prev.applianceCategories.filter((id) => id !== catId)
        : [...prev.applianceCategories, catId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitListing(form);
      if (res.data.success) {
        setSubmitted(true);
        toast.success('Listing submitted for review!');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit listing');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl shadow-md p-10">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Listing Submitted!</h1>
          <p className="text-gray-500 mb-6">Your listing is under review. We'll notify you once it's approved.</p>
          <a href="/" className="text-blue-600 hover:text-blue-700 font-medium">← Back to Home</a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <Wrench className="w-12 h-12 text-blue-600 mx-auto mb-3" />
        <h1 className="text-2xl font-bold text-gray-900">Join as a Technician</h1>
        <p className="text-gray-500 mt-1">Fill in the details below to get listed on FixItLocal</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input type="text" name="techName" value={form.techName} onChange={handleChange} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code *</label>
          <input type="text" name="zipCode" value={form.zipCode} onChange={handleChange} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
          <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Tell us about your experience..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Appliance Categories</label>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <label key={cat._id} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.applianceCategories.includes(cat._id)} onChange={() => toggleCategory(cat._id)} className="rounded text-blue-600 focus:ring-blue-500" />
                <span className="text-sm text-gray-700">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
        <button type="submit" disabled={submitting} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50">
          {submitting ? 'Submitting...' : 'Submit for Review'}
        </button>
      </form>
    </motion.div>
  );
}

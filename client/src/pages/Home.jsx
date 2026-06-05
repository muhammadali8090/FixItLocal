import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, MessageCircle, CheckCircle, Shield, Star, Zap, Wrench } from 'lucide-react';
import { fetchCategories } from '../services/categoryService';

export default function Home() {
  const navigate = useNavigate();
  const [zipCode, setZipCode] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories()
      .then((res) => {
        if (res.data.success) setCategories(res.data.data);
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (zipCode.trim()) params.set('zip', zipCode.trim());
    if (categoryId) params.set('category', categoryId);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Hero Section */}
      <section className="relative bg-[#F8FAFC] py-20 px-4 overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute -bottom-20 right-0 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-20 pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 rounded-full px-4 py-1.5 text-xs font-semibold"
            >
              <span>Trusted by 10,000+ homeowners</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                Fix Anything.
                <br />
                Find <span className="text-blue-600">Anyone.</span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-lg text-gray-500 max-w-md"
            >
              Connect with verified, local repair technicians &mdash; fast. Search by appliance type and zip code to get the right help today.
            </motion.p>

            {/* Search Widget */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <form
                onSubmit={handleSearch}
                className="bg-white rounded-2xl shadow-lg p-5 flex flex-col sm:flex-row gap-3 max-w-xl"
              >
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your zip code"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex-1">
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">All Appliances</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Find Techs
                </button>
              </form>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                Admin-verified listings
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <Star className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                Real homeowner reviews
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                Free to search
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column — Decorative Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative min-h-[380px] rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-8 flex items-center justify-center overflow-hidden"
          >
            {/* Floating badge — top-right */}
            <div className="absolute top-5 right-5 bg-white rounded-full px-4 py-2 shadow-lg text-sm font-semibold text-gray-900 z-20">
              ⭐ 4.9 avg rating
            </div>

            {/* Floating badge — bottom-left */}
            <div className="absolute bottom-5 left-5 bg-white rounded-full px-4 py-2 shadow-lg text-xs font-semibold text-gray-900 z-20">
              🔒 Verified &amp; Insured
            </div>

            {/* Mock technician cards */}
            <div className="relative w-full max-w-xs mx-auto">
              {/* Card 1 — back */}
              <div className="absolute top-0 left-2 w-full bg-white rounded-2xl shadow-md p-4 rotate-2 z-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">MD</div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 text-sm truncate">Mike D.</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-yellow-500 text-xs">★★★★☆</span>
                    </div>
                  </div>
                  <span className="ml-auto flex items-center gap-1 text-xs text-green-600 font-medium flex-shrink-0">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Available
                  </span>
                </div>
              </div>

              {/* Card 2 — middle */}
              <div className="absolute top-12 left-0 w-full bg-white rounded-2xl shadow-md p-4 -rotate-1 z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">SJ</div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 text-sm truncate">Sarah J.</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-yellow-500 text-xs">★★★★★</span>
                    </div>
                  </div>
                  <span className="ml-auto flex items-center gap-1 text-xs text-green-600 font-medium flex-shrink-0">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Available
                  </span>
                </div>
              </div>

              {/* Card 3 — front */}
              <div className="absolute top-24 left-2 w-full bg-white rounded-2xl shadow-lg p-4 rotate-1 z-20 border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">RT</div>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 text-sm truncate">Robert T.</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-yellow-500 text-xs">★★★★★</span>
                    </div>
                  </div>
                  <span className="ml-auto flex items-center gap-1 text-xs text-green-600 font-medium flex-shrink-0">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Available
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 px-4 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-md p-8 text-center"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verified Techs</h3>
            <p className="text-gray-500">Every technician is reviewed and approved by our team before being listed.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-md p-8 text-center"
          >
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Response</h3>
            <p className="text-gray-500">Message technicians directly and get quick responses for your repair needs.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-8 text-center"
          >
            <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Star className="w-7 h-7 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Reviews</h3>
            <p className="text-gray-500">Read honest reviews from real homeowners who have used their services.</p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-500 text-lg">Get your appliance fixed in 3 simple steps</p>
          </motion.div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {/* Dashed horizontal connector — only on md+ */}
            <div className="hidden md:block absolute top-10 left-[18%] right-[18%] h-0.5 border-t-2 border-dashed border-blue-200 z-0" />

            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative z-10 text-center"
            >
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <div className="mb-3">
                <Search className="w-8 h-8 text-blue-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Search Your Area</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Enter your zip code and select the appliance type to find techs near you.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="relative z-10 text-center"
            >
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <div className="mb-3">
                <MessageCircle className="w-8 h-8 text-blue-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Contact a Technician</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Browse verified profiles, read reviews, and message a technician directly.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative z-10 text-center"
            >
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <div className="mb-3">
                <CheckCircle className="w-8 h-8 text-blue-600 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Get It Fixed</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Schedule the repair and leave a review to help your community.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Appliance Categories */}
      <section className="py-20 px-4 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Browse by Appliance</h2>
            <p className="text-gray-500 text-lg">We cover a wide range of home appliances</p>
          </motion.div>

          {categories.length === 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-md p-6 animate-pulse">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg mx-auto mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {categories.map((cat, i) => (
                  <motion.button
                    key={cat._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => navigate(`/search?category=${cat._id}`)}
                    className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                  >
                    <Wrench className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                    <span className="text-gray-900 font-bold text-sm md:text-base">{cat.name}</span>
                  </motion.button>
                ))}
              </div>
              <div className="text-center mt-8">
                <button
                  onClick={() => navigate('/search')}
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  View All Categories &rarr;
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA / Join as a Technician */}
      <section className="relative bg-gradient-to-r from-blue-700 to-blue-900 py-20 px-4 overflow-hidden">
        {/* Decorative background icon */}
        <Wrench className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 text-white opacity-10" />

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left max-w-lg"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Are You a Repair Technician?
            </h2>
            <p className="text-blue-200 text-lg">
              Join FixItLocal, get discovered by homeowners in your area, and grow your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate('/submit-listing')}
              className="bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              Join as a Tech
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition-colors"
            >
              Sign Up Now
            </button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

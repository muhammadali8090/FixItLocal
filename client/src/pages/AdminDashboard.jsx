import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Shield, ListChecks, Users, Star, Wrench, CheckCircle, XCircle, Trash2, Edit3 } from 'lucide-react';
import { fetchAdminListings, updateListingStatus } from '../services/adminService';
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '../services/categoryService';
import { fetchAllReviews, updateReview, deleteReview } from '../services/reviewService';
import { updateListing } from '../services/listingService';
import { useAuth } from '../context/AuthContext';

const TAB_KEYS = { LISTINGS: 'listings', REVIEWS: 'reviews', CATEGORIES: 'categories', TECHNICIANS: 'technicians' };

export default function AdminDashboard() {
  const { user } = useAuth();
  const token = localStorage.getItem('token');
  const [activeTab, setActiveTab] = useState(TAB_KEYS.LISTINGS);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
          <Shield className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage listings, reviews, categories, and technicians</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {[
          { key: TAB_KEYS.LISTINGS, icon: ListChecks, label: 'Listings' },
          { key: TAB_KEYS.REVIEWS, icon: Star, label: 'Reviews' },
          { key: TAB_KEYS.CATEGORIES, icon: Wrench, label: 'Categories' },
          { key: TAB_KEYS.TECHNICIANS, icon: Users, label: 'Technicians' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.key ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        {activeTab === TAB_KEYS.LISTINGS && <ListingsTab token={token} />}
        {activeTab === TAB_KEYS.REVIEWS && <ReviewsTab token={token} />}
        {activeTab === TAB_KEYS.CATEGORIES && <CategoriesTab token={token} />}
        {activeTab === TAB_KEYS.TECHNICIANS && <TechniciansTab token={token} />}
      </div>
    </motion.div>
  );
}

function ListingsTab({ token }) {
  const [listings, setListings] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminListings(filter);
      if (res.data.success) setListings(res.data.data);
    } catch (err) { toast.error('Failed to load listings'); }
    finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (id, status) => {
    try {
      await updateListingStatus(id, status);
      toast.success(`Listing ${status}`);
      load();
    } catch (err) { toast.error('Failed to update status'); }
  };

  return (
    <div>
      <div className="flex gap-3 mb-4">
        {['pending', 'approved', 'rejected'].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === s ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      {loading ? <p className="text-gray-400">Loading...</p> : listings.length === 0 ? <p className="text-gray-400">No {filter} listings</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="pb-2">Name</th>
                <th className="pb-2">Email</th>
                <th className="pb-2">Zip</th>
                <th className="pb-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((l) => (
                <tr key={l._id} className="border-b border-gray-50">
                  <td className="py-3 font-medium text-gray-900">{l.techName}</td>
                  <td className="py-3 text-gray-500">{l.email}</td>
                  <td className="py-3 text-gray-500">{l.zipCode}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      {l.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatus(l._id, 'approved')} className="flex items-center gap-1 text-green-600 hover:text-green-700 text-xs font-medium"><CheckCircle className="w-3.5 h-3.5" />Approve</button>
                          <button onClick={() => handleStatus(l._id, 'rejected')} className="flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium"><XCircle className="w-3.5 h-3.5" />Reject</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ReviewsTab({ token }) {
  const [reviews, setReviews] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAllReviews(token);
      if (res.data.success) setReviews(res.data.data);
    } catch (err) { toast.error('Failed to load reviews'); }
    finally { setLoading(false); }
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const handleEdit = async (id) => {
    try {
      await updateReview(id, { rating: editRating, comment: editComment }, token);
      toast.success('Review updated');
      setEditId(null);
      load();
    } catch (err) { toast.error('Failed to update review'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return;
    try {
      await deleteReview(id, token);
      toast.success('Review deleted');
      load();
    } catch (err) { toast.error('Failed to delete review'); }
  };

  return (
    <div>
      {loading ? <p className="text-gray-400">Loading...</p> : reviews.length === 0 ? <p className="text-gray-400">No reviews</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="pb-2">User</th>
                <th className="pb-2">Technician</th>
                <th className="pb-2">Rating</th>
                <th className="pb-2">Comment</th>
                <th className="pb-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r._id} className="border-b border-gray-50">
                  <td className="py-3 text-gray-900">{r.userId?.name}</td>
                  <td className="py-3 text-gray-500">{r.technicianId?.techName}</td>
                  <td className="py-3 text-yellow-600 font-medium">{r.rating}★</td>
                  <td className="py-3 text-gray-500 max-w-xs truncate">{r.comment}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button onClick={() => { setEditId(r._id); setEditRating(r.rating); setEditComment(r.comment); }} className="text-blue-600 hover:text-blue-700"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(r._id)} className="text-red-600 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Edit Review</h3>
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map((s) => <button key={s} onClick={() => setEditRating(s)} className={`text-xl ${s <= editRating ? 'text-yellow-500' : 'text-gray-300'}`}>★</button>)}
            </div>
            <textarea value={editComment} onChange={(e) => setEditComment(e.target.value)} rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="flex gap-3">
              <button onClick={() => handleEdit(editId)} className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">Save</button>
              <button onClick={() => setEditId(null)} className="text-gray-500 hover:text-gray-700">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoriesTab({ token }) {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editSlug, setEditSlug] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchCategories();
      if (res.data.success) setCategories(res.data.data);
    } catch (err) { toast.error('Failed to load categories'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newName.trim() || !newSlug.trim()) return;
    try {
      await createCategory({ name: newName, slug: newSlug }, token);
      toast.success('Category created');
      setNewName(''); setNewSlug('');
      load();
    } catch (err) { toast.error('Failed to create category'); }
  };

  const handleUpdate = async (id) => {
    try {
      await updateCategory(id, { name: editName, slug: editSlug }, token);
      toast.success('Category updated');
      setEditId(null);
      load();
    } catch (err) { toast.error('Failed to update category'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category?')) return;
    try {
      await deleteCategory(id, token);
      toast.success('Category deleted');
      load();
    } catch (err) { toast.error('Failed to delete category'); }
  };

  return (
    <div>
      <form onSubmit={handleCreate} className="flex gap-3 mb-6">
        <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Name" className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="text" value={newSlug} onChange={(e) => setNewSlug(e.target.value)} placeholder="slug" className="w-40 px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700">Add</button>
      </form>
      {loading ? <p className="text-gray-400">Loading...</p> : (
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              {editId === cat._id ? (
                <div className="flex gap-2 flex-1">
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm" />
                  <input type="text" value={editSlug} onChange={(e) => setEditSlug(e.target.value)} className="w-32 px-3 py-1.5 border border-gray-200 rounded-lg text-sm" />
                  <button onClick={() => handleUpdate(cat._id)} className="text-green-600 text-sm font-medium">Save</button>
                  <button onClick={() => setEditId(null)} className="text-gray-400 text-sm">Cancel</button>
                </div>
              ) : (
                <>
                  <span className="text-gray-900 font-medium">{cat.name} <span className="text-gray-400 text-xs ml-1">({cat.slug})</span></span>
                  <div className="flex gap-3">
                    <button onClick={() => { setEditId(cat._id); setEditName(cat.name); setEditSlug(cat.slug); }} className="text-blue-600 hover:text-blue-700"><Edit3 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(cat._id)} className="text-red-600 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TechniciansTab({ token }) {
  const [technicians, setTechnicians] = useState([]);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminListings('approved');
      if (res.data.success) setTechnicians(res.data.data);
    } catch (err) { toast.error('Failed to load technicians'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleEdit = async (id) => {
    try {
      await updateListing(id, editForm, token);
      toast.success('Technician updated');
      setEditId(null);
      load();
    } catch (err) { toast.error('Failed to update technician'); }
  };

  const filtered = technicians.filter((t) => t.techName.toLowerCase().includes(search.toLowerCase()) || t.zipCode.includes(search));

  return (
    <div>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or zip..." className="w-full max-w-sm px-4 py-2 border border-gray-200 rounded-xl text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      {loading ? <p className="text-gray-400">Loading...</p> : filtered.length === 0 ? <p className="text-gray-400">No technicians found</p> : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <div key={t._id} className="p-4 bg-gray-50 rounded-xl">
              {editId === t._id ? (
                <div className="space-y-3">
                  <input type="text" value={editForm.techName || ''} onChange={(e) => setEditForm({...editForm, techName: e.target.value})} placeholder="Name" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                  <input type="text" value={editForm.phone || ''} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} placeholder="Phone" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                  <textarea value={editForm.bio || ''} onChange={(e) => setEditForm({...editForm, bio: e.target.value})} placeholder="Bio" rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                  <div className="flex gap-3">
                    <button onClick={() => handleEdit(t._id)} className="text-green-600 text-sm font-medium">Save</button>
                    <button onClick={() => setEditId(null)} className="text-gray-400 text-sm">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{t.techName}</p>
                    <p className="text-sm text-gray-500">{t.phone} | {t.email} | {t.zipCode}</p>
                    <p className="text-sm text-gray-400">{t.bio?.substring(0, 80)}</p>
                  </div>
                  <button onClick={() => { setEditId(t._id); setEditForm({ techName: t.techName, phone: t.phone, email: t.email, bio: t.bio, zipCode: t.zipCode }); }} className="text-blue-600 hover:text-blue-700"><Edit3 className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

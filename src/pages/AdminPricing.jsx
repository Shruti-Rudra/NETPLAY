import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Plus, X, Trash2, Edit2, ArrowLeft } from 'lucide-react';

const emptyForm = {
  title: '',
  price: '',
  description: '',
  features: [],
  duration: '/ month',
  isRecommended: false
};

const AdminPricing = () => {
  const navigate = useNavigate();
  const { user, token, loading: authLoading } = useAuth();
  const [pricings, setPricings] = useState([]);
  const [loadingPricings, setLoadingPricings] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [featureInput, setFeatureInput] = useState('');

  const fetchPricings = async () => {
    try {
      setLoadingPricings(true);
      const res = await fetch('/api/pricing');
      const data = await res.json();
      if (data.success) {
        setPricings(data.data);
      }
    } catch (err) {
      toast.error('Failed to fetch pricing plans');
    } finally {
      setLoadingPricings(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'admin') {
      toast.error('Admin access only');
      navigate('/dashboard');
      return;
    }
    fetchPricings();
  }, [user, authLoading, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const price = Number(form.price);
    const description = form.description.trim();

    if (!title || isNaN(price) || !description) {
      toast.error('Please fill all required fields correctly');
      return;
    }

    try {
      const url = editingId ? `/api/pricing/${editingId}` : '/api/pricing';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...form, price }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(editingId ? 'Plan updated' : 'Plan added');
        setEditingId(null);
        setForm(emptyForm);
        fetchPricings();
      } else {
        toast.error(data.error || 'Operation failed');
      }
    } catch (err) {
      toast.error('Failed to save pricing plan');
    }
  };

  const onEdit = (plan) => {
    setEditingId(plan._id);
    setForm({
      title: plan.title,
      price: plan.price.toString(),
      description: plan.description,
      features: plan.features || [],
      duration: plan.duration || '/ month',
      isRecommended: !!plan.isRecommended
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;
    try {
      const res = await fetch(`/api/pricing/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Plan deleted');
        fetchPricings();
        if (editingId === id) {
          setEditingId(null);
          setForm(emptyForm);
        }
      } else {
        toast.error(data.error || 'Delete failed');
      }
    } catch (err) {
      toast.error('Failed to delete pricing plan');
    }
  };

  const addFeature = () => {
    if (!featureInput.trim()) return;
    if (form.features.includes(featureInput.trim())) {
      toast.warn('Feature already exists');
      return;
    }
    setForm((f) => ({ ...f, features: [...f.features, featureInput.trim()] }));
    setFeatureInput('');
  };

  const removeFeature = (idx) => {
    setForm((f) => ({ ...f, features: f.features.filter((_, i) => i !== idx) }));
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-background text-foreground flex items-center justify-center">
        <div className="w-14 h-14 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black">Manage Pricing Plans</h1>
            <p className="text-muted-foreground font-medium">
              Create and manage subscription plans for your users.
            </p>
          </div>
          <button
            onClick={() => navigate('/admin')}
            className="px-4 py-2 border border-border rounded-lg font-bold hover:border-primary hover:text-primary transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={18} /> Back to Admin
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-secondary/30 border border-border rounded-3xl p-8 h-fit">
            <h2 className="text-2xl font-black mb-6">{editingId ? 'Edit Plan' : 'Add New Plan'}</h2>
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Plan Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors font-bold"
                  placeholder="e.g., Premium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Price (₹)</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors font-bold"
                  placeholder="999"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Duration</label>
                  <input
                    value={form.duration}
                    onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                    className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors font-bold"
                    placeholder="e.g., / month"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Recommended?</label>
                  <div className="flex items-center gap-4 py-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={form.isRecommended}
                        onChange={(e) => setForm((f) => ({ ...f, isRecommended: e.target.checked }))}
                      />
                      <div className="w-11 h-6 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      <span className="ms-3 text-sm font-bold">{form.isRecommended ? 'Yes' : 'No'}</span>
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors font-medium"
                  placeholder="Short summary of the plan..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2">Features</label>
                <div className="flex gap-2 mb-3">
                  <input
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                    className="flex-1 bg-background border-2 border-border rounded-xl px-4 py-2 focus:border-primary outline-none transition-colors"
                    placeholder="Add a feature (e.g., Free water)"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="p-3 bg-secondary text-primary rounded-xl hover:bg-primary hover:text-black transition-all"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.features.map((feat, i) => (
                    <span key={i} className="bg-background border border-border px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 group">
                      {feat}
                      <button type="button" onClick={() => removeFeature(i)} className="text-red-500 hover:text-red-700">
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  {form.features.length === 0 && <p className="text-xs text-muted-foreground italic">No features added yet</p>}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="flex-1 px-6 py-4 bg-primary text-black rounded-2xl font-black shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  {editingId ? 'Update Plan' : 'Create Plan'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm(emptyForm);
                    }}
                    className="px-6 py-4 border-2 border-border rounded-2xl font-black hover:bg-secondary transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Section */}
          <div className="bg-secondary/30 border border-border rounded-3xl p-8 overflow-hidden h-fit">
            <h2 className="text-2xl font-black mb-6">Existing Plans</h2>
            <div className="space-y-4 max-h-[700px] overflow-auto pr-1 custom-scrollbar">
              {loadingPricings ? (
                <div className="text-center py-20">
                  <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
                </div>
              ) : pricings.length === 0 ? (
                <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl opacity-50">
                   <p className="font-bold">No pricing plans found.</p>
                </div>
              ) : (
                pricings.map((plan) => (
                  <div key={plan._id} className="bg-background border border-border rounded-2xl p-6 group hover:border-primary/50 transition-all shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                         <div className="flex items-center gap-2 mb-1">
                           <h3 className="text-xl font-black">{plan.title}</h3>
                           {plan.isRecommended && (
                             <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded-full border border-primary/30 flex items-center gap-1">
                               🏆 Recommended
                             </span>
                           )}
                         </div>
                         <p className="text-2xl font-black text-primary">₹{plan.price} <span className="text-xs text-muted-foreground">{plan.duration}</span></p>
                       </div>
                       <div className="flex gap-2">
                         <button
                           onClick={() => onEdit(plan)}
                           className="p-2 text-primary bg-primary/10 rounded-lg hover:bg-primary hover:text-black transition-all"
                         >
                           <Edit2 size={16} />
                         </button>
                         <button
                           onClick={() => onDelete(plan._id)}
                           className="p-2 text-red-500 bg-red-500/10 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                         >
                           <Trash2 size={16} />
                         </button>
                       </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{plan.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                       {plan.features.map((f, i) => (
                         <span key={i} className="text-[10px] font-black uppercase tracking-wider bg-secondary px-2 py-0.5 rounded border border-border">
                           {f}
                         </span>
                       ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPricing;

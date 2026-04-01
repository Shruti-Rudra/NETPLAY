import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  DEFAULT_SERVICES,
  SERVICE_ICON_OPTIONS,
  SERVICES_STORAGE_KEY,
} from '../data/services';

const emptyForm = {
  title: '',
  description: '',
  image: '',
  icon: 'activity',
};

const AdminServices = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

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
    try {
      const raw = localStorage.getItem(SERVICES_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) setServices(parsed);
    } catch {
      setServices(DEFAULT_SERVICES);
    }
  }, [user, authLoading, navigate]);

  const sortedServices = useMemo(
    () => [...services].sort((a, b) => Number(a.id) - Number(b.id)),
    [services]
  );

  const persist = (next) => {
    setServices(next);
    localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(next));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const description = form.description.trim();
    const image = form.image.trim();
    if (!title || !description || !image) {
      toast.error('Please fill all fields');
      return;
    }
    if (editingId) {
      const updated = services.map((s) =>
        s.id === editingId ? { ...s, title, description, image, icon: form.icon } : s
      );
      persist(updated);
      toast.success('Service updated');
    } else {
      const nextId = services.length ? Math.max(...services.map((s) => Number(s.id) || 0)) + 1 : 1;
      const created = [...services, { id: nextId, title, description, image, icon: form.icon }];
      persist(created);
      toast.success('Service added');
    }
    setEditingId(null);
    setForm(emptyForm);
  };

  const onEdit = (service) => {
    setEditingId(service.id);
    setForm({
      title: service.title || '',
      description: service.description || '',
      image: service.image || '',
      icon: service.icon || 'activity',
    });
  };

  const onDelete = (id) => {
    const updated = services.filter((s) => s.id !== id);
    persist(updated.length ? updated : DEFAULT_SERVICES);
    toast.success('Service deleted');
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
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
            <h1 className="text-3xl font-black">Manage Services</h1>
            <p className="text-muted-foreground font-medium">
              Add, update, and delete facilities shown on the home page.
            </p>
          </div>
          <button
            onClick={() => navigate('/admin')}
            className="px-4 py-2 border border-border rounded-lg font-bold hover:border-primary hover:text-primary transition-colors"
          >
            Back to Admin
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-secondary/30 border border-border rounded-2xl p-6">
            <h2 className="text-xl font-black mb-4">{editingId ? 'Edit Service' : 'Add Service'}</h2>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2"
                  placeholder="Service title"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2"
                  placeholder="Service description"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Image URL</label>
                <input
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Icon</label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2"
                >
                  {SERVICE_ICON_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-black">
                  {editingId ? 'Update' : 'Add'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm(emptyForm);
                    }}
                    className="px-4 py-2 border border-border rounded-lg font-bold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="bg-secondary/30 border border-border rounded-2xl p-6">
            <h2 className="text-xl font-black mb-4">Existing Services</h2>
            <div className="space-y-3 max-h-[620px] overflow-auto pr-1">
              {sortedServices.map((service) => (
                <div key={service.id} className="bg-background border border-border rounded-xl p-4">
                  <p className="font-black">{service.title}</p>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{service.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">Icon: {service.icon}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => onEdit(service)}
                      className="px-3 py-1.5 text-xs font-bold border border-primary text-primary rounded-lg hover:bg-primary/10"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(service.id)}
                      className="px-3 py-1.5 text-xs font-bold border border-red-500 text-red-500 rounded-lg hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminServices;


import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, DollarSign, Activity, LogOut, CheckCircle2, XCircle, Clock3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const { user, token, loading: authLoading, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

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
    fetchAdminData();
  }, [user, authLoading, navigate]);

  const fetchAdminData = async () => {
    if (!token) return;
    setLoadingData(true);
    try {
      const [bookingsRes, usersRes] = await Promise.all([
        fetch('/api/bookings', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('/api/users', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      const bookingsData = await bookingsRes.json();
      const usersData = await usersRes.json();

      if (bookingsData.success) setBookings(bookingsData.data || []);
      if (usersData.success) setUsers(usersData.data || []);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoadingData(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    if (!token) return;
    setUpdatingId(bookingId);
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!data.success) {
        toast.error(data.error || 'Failed to update booking');
        return;
      }
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: data.data.status } : b))
      );
      toast.success(`Booking marked as ${status}`);
    } catch (error) {
      toast.error('Network error while updating booking');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const stats = useMemo(() => {
    const revenue = bookings
      .filter((b) => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + (Number(b.totalPrice) || 0), 0);
    const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
    const pending = bookings.filter((b) => b.status === 'pending').length;
    const utilization = Math.min(
      100,
      Math.round((bookings.filter((b) => b.status !== 'cancelled').length / 12) * 100)
    );
    return [
      { title: 'Total Revenue', value: `₹${revenue}`, icon: <DollarSign size={20} className="text-primary" /> },
      { title: 'Confirmed Bookings', value: String(confirmed), icon: <Calendar size={20} className="text-accent" /> },
      { title: 'Total Users', value: String(users.length), icon: <Users size={20} className="text-emerald-500" /> },
      { title: 'Pending Queue', value: `${pending} (${utilization}%)`, icon: <Activity size={20} className="text-blue-500" /> }
    ];
  }, [bookings, users.length]);

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-background text-foreground flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-border/50 pb-6">
          <div>
            <h1 className="text-3xl font-black mb-1">Admin Portal 👑</h1>
            <p className="text-muted-foreground font-medium">Manage bookings, users, and approval workflow.</p>
          </div>
          <div className="flex gap-3">
             <button
               onClick={() => {
                 logout();
                 navigate('/');
               }}
               className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-bold hover:bg-red-500/10 hover:text-red-500 hover:border-red-500 transition-colors bg-secondary/30"
             >
               <LogOut size={16} /> Exit Admin
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
             <motion.div 
               key={idx}
               whileHover={{ y: -4 }}
               className="bg-secondary/40 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm flex flex-col"
             >
              <div className="flex justify-between items-start mb-3">
                 <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center border border-border shadow-sm">
                   {stat.icon}
                 </div>
               </div>
               <h3 className="text-muted-foreground font-bold text-sm mb-1">{stat.title}</h3>
               <p className="text-3xl font-black">{stat.value}</p>
             </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="bg-secondary/40 backdrop-blur-sm border border-border/50 rounded-2xl shadow-sm overflow-hidden">
           {/* Tabs */}
           <div className="flex border-b border-border bg-background/50 px-6">
              {['overview', 'bookings', 'users'].map((tab) => (
                 <button 
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`px-6 py-4 text-sm font-bold capitalize transition-colors border-b-2 ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                 >
                   {tab}
                 </button>
              ))}
           </div>

           {/* Tab Content */}
           <div className="p-6 min-h-[420px]">
             {loadingData ? (
               <div className="h-[300px] flex items-center justify-center">
                 <div className="text-center">
                   <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                   <p className="text-muted-foreground font-bold">Loading {activeTab} data...</p>
                 </div>
               </div>
             ) : activeTab === 'overview' ? (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="bg-background border border-border rounded-xl p-5">
                   <h3 className="font-black mb-2">Booking Status</h3>
                   <p className="text-sm text-muted-foreground">Pending: {bookings.filter((b) => b.status === 'pending').length}</p>
                   <p className="text-sm text-muted-foreground">Confirmed: {bookings.filter((b) => b.status === 'confirmed').length}</p>
                   <p className="text-sm text-muted-foreground">Cancelled: {bookings.filter((b) => b.status === 'cancelled').length}</p>
                 </div>
                 <div className="bg-background border border-border rounded-xl p-5">
                   <h3 className="font-black mb-2">Payments</h3>
                   <p className="text-sm text-muted-foreground">Paid: {bookings.filter((b) => b.paymentStatus === 'paid').length}</p>
                   <p className="text-sm text-muted-foreground">Unpaid: {bookings.filter((b) => b.paymentStatus !== 'paid').length}</p>
                 </div>
                 <div className="bg-background border border-border rounded-xl p-5">
                   <h3 className="font-black mb-2">Quick Action</h3>
                   <div className="flex flex-wrap gap-2">
                     <button
                       onClick={() => setActiveTab('bookings')}
                       className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-bold"
                     >
                       Open Booking Queue
                     </button>
                     <button
                       onClick={() => navigate('/admin/services')}
                       className="mt-2 px-4 py-2 border border-border rounded-lg font-bold hover:border-primary hover:text-primary"
                     >
                       Manage Services
                     </button>
                     <button
                       onClick={() => navigate('/admin/pricing')}
                       className="mt-2 px-4 py-2 bg-background border border-border rounded-lg font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-all"
                     >
                       Manage Pricing
                     </button>
                   </div>
                 </div>
               </div>
             ) : activeTab === 'bookings' ? (
               <div>
                 <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                   <h3 className="text-xl font-black">Booking Queue</h3>
                   <select
                     value={statusFilter}
                     onChange={(e) => setStatusFilter(e.target.value)}
                     className="bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold"
                   >
                     <option value="all">All</option>
                     <option value="pending">Pending</option>
                     <option value="confirmed">Confirmed</option>
                     <option value="cancelled">Cancelled</option>
                     <option value="completed">Completed</option>
                   </select>
                 </div>
                 <div className="space-y-3">
                   {filteredBookings.length === 0 ? (
                     <div className="text-center py-16 border border-dashed border-border rounded-xl text-muted-foreground font-bold">
                       No bookings found.
                     </div>
                   ) : (
                     filteredBookings.map((bk) => (
                       <div key={bk._id} className="bg-background border border-border rounded-xl p-4">
                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                           <div>
                             <p className="font-black">
                               Court {bk.courtNumber} - {new Date(bk.date).toLocaleDateString()}
                             </p>
                             <p className="text-sm text-muted-foreground font-medium">
                               {bk.startTime} - {bk.endTime} | User: {bk.user?.name || bk.user?.email || 'Unknown'}
                             </p>
                             <p className="text-xs font-bold text-muted-foreground mt-1">
                               Payment: {bk.paymentStatus} | Amount: ₹{bk.totalPrice}
                             </p>
                           </div>
                           <div className="flex flex-wrap gap-2">
                             <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-secondary border border-border">
                               {bk.status}
                             </span>
                             <button
                               disabled={updatingId === bk._id}
                               onClick={() => handleUpdateBookingStatus(bk._id, 'confirmed')}
                               className="px-3 py-2 text-xs font-bold rounded-lg border border-green-500 text-green-500 hover:bg-green-500/10 flex items-center gap-1 disabled:opacity-50"
                             >
                               <CheckCircle2 size={14} /> Confirm
                             </button>
                             <button
                               disabled={updatingId === bk._id}
                               onClick={() => handleUpdateBookingStatus(bk._id, 'cancelled')}
                               className="px-3 py-2 text-xs font-bold rounded-lg border border-red-500 text-red-500 hover:bg-red-500/10 flex items-center gap-1 disabled:opacity-50"
                             >
                               <XCircle size={14} /> Cancel
                             </button>
                             <button
                               disabled={updatingId === bk._id}
                               onClick={() => handleUpdateBookingStatus(bk._id, 'completed')}
                               className="px-3 py-2 text-xs font-bold rounded-lg border border-blue-500 text-blue-500 hover:bg-blue-500/10 flex items-center gap-1 disabled:opacity-50"
                             >
                               <Clock3 size={14} /> Complete
                             </button>
                           </div>
                         </div>
                       </div>
                     ))
                   )}
                 </div>
               </div>
             ) : (
               <div className="space-y-3">
                 <h3 className="text-xl font-black mb-2">Users</h3>
                 {users.length === 0 ? (
                   <div className="text-center py-16 border border-dashed border-border rounded-xl text-muted-foreground font-bold">
                     No users found.
                   </div>
                 ) : (
                   users.map((u) => (
                     <div key={u._id} className="bg-background border border-border rounded-xl p-4 flex items-center justify-between">
                       <div>
                         <p className="font-black">{u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim()}</p>
                         <p className="text-sm text-muted-foreground">{u.email}</p>
                       </div>
                       <span className="text-xs font-bold px-3 py-1 rounded-full border border-border uppercase">
                         {u.role}
                       </span>
                     </div>
                   ))
                 )}
               </div>
             )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;

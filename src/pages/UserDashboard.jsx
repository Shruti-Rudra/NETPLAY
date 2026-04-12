import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Calendar, Clock, CreditCard, ChevronRight, Edit3, X, Save, CheckCircle2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, token, logout, updateProfile, loading: authLoading } = useAuth();
  
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ name: '', phone: '' });
  const [editError, setEditError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  const [selectingPlan, setSelectingPlan] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    } else if (user) {
      setEditData({ name: user.name, phone: user.phone || '' });
      if (user.membership === 'none') {
        setShowMembershipModal(true);
      } else {
        setShowMembershipModal(false);
      }
      fetchBookings();
    }
  }, [user, authLoading, navigate]);

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);
      const res = await fetch('/api/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleUpdateProfile = async () => {
    setEditError('');
    setIsSaving(true);
    const result = await updateProfile(editData);
    if (result.success) {
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } else {
      setEditError(result.error || 'Failed to update profile');
      toast.error(result.error || 'Failed to update profile');
    }
    setIsSaving(false);
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const { selectMembership } = useAuth();

  const handleSelectPlan = async (planName) => {
    setSelectingPlan(true);
    const result = await selectMembership(planName);
    if (result.success) {
      setShowMembershipModal(false);
      toast.success(`Successfully subscribed to ${planName} plan!`);
    } else {
      toast.error(result.error || 'Failed to subscribe');
    }
    setSelectingPlan(false);
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-background text-foreground flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4 border-b border-border/50 pb-6">
          <div>
            <h1 className="text-3xl font-black mb-1">Hello, {user.name} 👋</h1>
            <p className="text-muted-foreground font-medium">Manage your bookings, memberships, and profile settings.</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-bold hover:bg-red-500/10 hover:text-red-500 hover:border-red-500 transition-colors bg-secondary/30">
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Bookings) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-secondary/40 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold flex items-center gap-2"><Calendar className="text-primary"/> Upcoming Bookings</h2>
                 <Link to="/book" className="text-sm font-bold text-primary hover:underline">Book New Court</Link>
              </div>

              {loadingBookings ? (
                <div className="text-center py-10">
                  <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mx-auto"></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-10 bg-background rounded-xl border border-dashed border-border text-muted-foreground font-medium">
                  You have no upcoming bookings.
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((bk) => (
                    <motion.div 
                      whileHover={{ scale: 1.01 }}
                      key={bk._id} 
                      className="bg-background rounded-xl p-4 border border-border/60 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-primary/50 transition-colors"
                    >
                      <div className="flex gap-4 items-center">
                         <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-black text-xl">
                            {bk.courtNumber}
                         </div>
                         <div>
                            <p className="text-sm text-muted-foreground font-bold">{new Date(bk.date).toLocaleDateString()}</p>
                            <p className="text-base font-black flex items-center gap-1"><Clock size={16}/> {bk.startTime} - {bk.endTime}</p>
                         </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/3">
                         <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${bk.status === 'confirmed' ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-muted text-muted-foreground border border-border'}`}>
                           {bk.status}
                         </span>
                         <button className="text-primary hover:text-accent p-2 bg-primary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight size={20} />
                         </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Payment History Placeholder */}
            <div className="bg-secondary/40 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm">
               <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><CreditCard className="text-primary"/> Recent Payments</h2>
               <div className="text-center py-6 bg-background rounded-xl border border-dashed border-border text-muted-foreground text-sm font-medium">
                  No recent payment history found.
               </div>
            </div>
          </div>

          {/* Sidebar (Profile Info) */}
          <div className="space-y-8">
             <div className="bg-secondary/40 border border-border/50 rounded-2xl p-6 flex flex-col items-center shadow-sm relative overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-accent p-1 mb-4 shadow-lg">
                  <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                    <span className="text-3xl font-black text-foreground">{getInitials(user.name)}</span>
                  </div>
                </div>
                
                <AnimatePresence mode="wait">
                  {isEditing ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full"
                    >
                      <div className="flex justify-between items-center mb-4 border-b border-border/50 pb-2">
                        <h3 className="text-sm font-bold text-muted-foreground">Edit Profile</h3>
                        <button onClick={() => setIsEditing(false)} className="text-muted-foreground hover:text-foreground">
                          <X size={18} />
                        </button>
                      </div>

                      {editError && (
                        <div className="text-xs text-red-500 font-bold mb-3 text-center bg-red-500/10 py-2 rounded-md">
                          {editError}
                        </div>
                      )}

                      <div className="space-y-4 mb-6">
                        <div>
                          <label className="text-xs font-bold text-muted-foreground mb-1 block">Full Name</label>
                          <input 
                            type="text"
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                            value={editData.name}
                            onChange={(e) => setEditData({...editData, name: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-muted-foreground mb-1 block">Phone Number</label>
                          <input 
                            type="text"
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                            value={editData.phone}
                            onChange={(e) => setEditData({...editData, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      <button 
                        onClick={handleUpdateProfile}
                        disabled={isSaving}
                        className="w-full py-2 bg-primary text-primary-foreground font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-accent transition-colors disabled:opacity-70"
                      >
                        {isSaving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full flex flex-col items-center"
                    >
                      <h3 className="text-xl font-black mb-1 text-center">{user.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{user.email}</p>
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase border border-primary/30 mb-6">
                        {user.membership || 'Standard'} Member
                      </span>

                      <div className="w-full space-y-4 pt-4 border-t border-border/50">
                         <div className="flex justify-between">
                           <span className="text-sm font-bold text-muted-foreground">Phone</span>
                           <span className="text-sm font-bold text-foreground">{user.phone || 'Not provided'}</span>
                         </div>
                         <div className="flex justify-between">
                           <span className="text-sm font-bold text-muted-foreground">Role</span>
                           <span className="text-sm font-bold text-primary capitalize">{user.role}</span>
                         </div>
                         <button 
                           onClick={() => setIsEditing(true)}
                           className="w-full mt-4 py-2 border border-border rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary/10 hover:text-primary transition-colors"
                         >
                           <Edit3 size={16} /> Edit Profile
                         </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>

        </div>
      </div>

      {/* Membership Selection Modal */}
      <AnimatePresence>
        {showMembershipModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-secondary/95 border border-border shadow-2xl rounded-3xl max-w-3xl w-full p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-black mb-2">Choose Your Plan</h2>
                <p className="text-muted-foreground font-medium">Select a membership plan to unlock booking features.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Basic Plan */}
                <div className="bg-background border-2 border-border rounded-2xl p-6 flex flex-col group hover:border-primary/50 transition-colors">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold bg-primary/10 text-primary w-min px-3 py-1 rounded-full uppercase tracking-wider text-sm mb-2">Basic</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black">₹499</span>
                      <span className="text-muted-foreground text-sm font-bold">/month</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> Standard court access</li>
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> 2 days advance booking</li>
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> Standard support</li>
                  </ul>
                  <button 
                    onClick={() => handleSelectPlan('basic')}
                    disabled={selectingPlan}
                    className="w-full py-3 bg-secondary border-2 border-border text-foreground font-bold rounded-xl hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all disabled:opacity-50"
                  >
                    Select Basic
                  </button>
                </div>

                {/* Premium Plan */}
                <div className="bg-background border-2 border-primary relative rounded-2xl p-6 flex flex-col shadow-lg shadow-primary/10 transform scale-105">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold bg-primary/10 text-primary w-min px-3 py-1 rounded-full uppercase tracking-wider text-sm mb-2">Premium</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black">₹999</span>
                      <span className="text-muted-foreground text-sm font-bold">/month</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> Elite court access</li>
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> 7 days advance booking</li>
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> Free equipment rental</li>
                     <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-primary"/> Priority support</li>
                  </ul>
                  <button 
                    onClick={() => handleSelectPlan('premium')}
                    disabled={selectingPlan}
                    className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-accent transition-all shadow-lg hover:shadow-primary/30 disabled:opacity-50"
                  >
                    Get Premium
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserDashboard;

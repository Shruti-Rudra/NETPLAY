import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, DollarSign, Calendar, Clock, Star, Heart, Search, Check, X, ShieldAlert, Award, UserCheck, Briefcase, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Coaches = () => {
  const { user, token } = useAuth();
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(null);
  const [myProfile, setMyProfile] = useState({
    sportType: 'Badminton',
    experience: 0,
    pricePerSession: 0,
    availability: []
  });

  const fetchCoaches = async () => {
    try {
      const res = await fetch('/api/coaches', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setCoaches(data.data);
      }
    } catch (err) {
      toast.error('Failed to fetch coaches');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyProfile = async () => {
    try {
      const res = await fetch('/api/coaches/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success && data.data) {
        setMyProfile(data.data);
      }
    } catch (err) {
      console.log('No profile found yet');
    }
  };

  useEffect(() => {
    fetchCoaches();
    fetchMyProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (user && user.role === 'player') {
      return toast.error("Once you become a Player, you cannot register as a Coach.");
    }
    try {
      const res = await fetch('/api/coaches/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(myProfile)
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Coach profile updated!');
        setShowProfileModal(false);
        fetchCoaches();
      }
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const handleBookCoach = async (coachId, slot) => {
    try {
      const res = await fetch(`/api/coaches/${coachId}/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          date: slot.date,
          time: slot.startTime,
          duration: 1
        })
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Coach session requested! Complete payment to confirm.');
        setShowBookingModal(null);
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error('Failed to book session');
    }
  };

  const addAvailabilitySlot = () => {
    setMyProfile({
      ...myProfile,
      availability: [
        ...myProfile.availability,
        { date: '', startTime: '', endTime: '' }
      ]
    });
  };

  const removeAvailabilitySlot = (index) => {
    const newSlots = [...myProfile.availability];
    newSlots.splice(index, 1);
    setMyProfile({ ...myProfile, availability: newSlots });
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-12 text-center lg:text-left">
          <div className="max-w-2xl mx-auto lg:mx-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">Expert <span className="text-primary">Coaching</span></h1>
            <p className="text-muted-foreground font-medium text-lg leading-relaxed">
              Unlock your full potential with certified professional coaches. personalized training sessions for every level.
            </p>
          </div>
          <div className="mx-auto lg:mx-0">
            <button 
              onClick={() => {
                if (user && user.role === 'player') {
                  return toast.error("Once you become a Player, you cannot register as a Coach.");
                }
                setShowProfileModal(true);
              }}
              className="bg-primary text-black px-10 py-5 rounded-[2rem] font-black flex items-center gap-2 hover:scale-[1.05] active:scale-[0.95] transition-all shadow-2xl shadow-primary/20"
            >
              <GraduationCap size={24} /> Become a Coach
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {coaches.map((coach) => (
              <motion.div
                key={coach._id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                className="bg-secondary/30 backdrop-blur-md border border-border/50 rounded-[3rem] overflow-hidden group shadow-2xl transition-all duration-500 flex flex-col h-full hover:border-primary/50"
              >
                {/* Visual Accent */}
                <div className="h-4 w-full bg-gradient-to-r from-primary/5 via-primary to-primary/5" />
                
                <div className="p-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-20 h-20 bg-background border-4 border-secondary rounded-3xl flex items-center justify-center text-primary shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <Briefcase size={36} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                       <div className="bg-primary/20 text-primary text-[10px] font-black px-4 py-2 rounded-full border border-primary/20 uppercase tracking-widest">
                        {coach.sportType}
                      </div>
                      <div className="flex items-center gap-1 bg-background/50 px-3 py-1 rounded-lg border border-border">
                        <Star size={14} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-black italic">4.9</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black mb-2 text-foreground group-hover:text-primary transition-colors">
                    {coach.user.name}
                  </h3>
                  <p className="font-bold text-muted-foreground flex items-center gap-2 mb-8">
                    <Award size={18} className="text-primary" /> {coach.experience} Years of Excellence
                  </p>

                  <div className="space-y-4 mb-10 text-sm font-bold text-foreground/80">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-background/50 border border-border group-hover:border-primary/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><DollarSign size={20} /></div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase mb-0.5">Session Price</p>
                        <p className="text-xl">₹{coach.pricePerSession}</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowBookingModal(coach)}
                    disabled={coach.user._id === user._id}
                    className="mt-auto w-full py-5 bg-background border-2 border-border group-hover:border-primary group-hover:bg-primary group-hover:text-black transition-all duration-300 font-black rounded-3xl flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {coach.user._id === user._id ? (
                      'Viewing Your Profile'
                    ) : (
                      <>Book a Session <Check size={20} /></>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
            {coaches.length === 0 && (
              <div className="col-span-full text-center py-24 bg-secondary/10 rounded-[4rem] border-4 border-dashed border-border opacity-60">
                 <ShieldAlert size={64} className="mx-auto mb-6 text-primary" />
                 <h3 className="text-3xl font-black mb-2">No Coaches Listed</h3>
                 <p className="font-bold text-muted-foreground">Certified coaches are joining soon. Stay tuned!</p>
              </div>
            )}
          </div>
        )}

        {/* Coach Profile Modal */}
        {showProfileModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl overflow-y-auto pt-20 pb-20">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-secondary w-full max-w-3xl border-2 border-primary/20 rounded-[4rem] p-12 shadow-[0_0_80px_rgba(var(--primary)/0.15)] relative"
            >
              <button 
                onClick={() => setShowProfileModal(false)}
                className="absolute top-10 right-10 p-4 rounded-3xl hover:bg-red-500/10 hover:text-red-500 transition-all text-muted-foreground"
              >
                <X size={28} />
              </button>
              
              <div className="mb-12">
                <h2 className="text-5xl font-black mb-3">Coach <span className="text-primary">Registry</span></h2>
                <p className="text-muted-foreground font-bold text-lg">Define your specialty and join our elite coaching team.</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="block text-xs font-black uppercase text-primary tracking-[0.2em] ml-2">Sport Type</label>
                    <input 
                      type="text" required 
                      placeholder="e.g. Badminton"
                      className="w-full bg-background border-2 border-border p-6 rounded-[2rem] focus:border-primary outline-none transition-all font-black text-lg shadow-inner"
                      value={myProfile.sportType}
                      onChange={(e) => setMyProfile({...myProfile, sportType: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-xs font-black uppercase text-primary tracking-[0.2em] ml-2">Years of Experience</label>
                    <input 
                      type="number" required 
                      className="w-full bg-background border-2 border-border p-6 rounded-[2rem] focus:border-primary outline-none transition-all font-black text-lg shadow-inner"
                      value={myProfile.experience}
                      onChange={(e) => setMyProfile({...myProfile, experience: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-xs font-black uppercase text-primary tracking-[0.2em] ml-2">Price per Session (₹)</label>
                    <input 
                      type="number" required 
                      className="w-full bg-background border-2 border-border p-6 rounded-[2rem] focus:border-primary outline-none transition-all font-black text-2xl shadow-inner text-center text-primary"
                      value={myProfile.pricePerSession}
                      onChange={(e) => setMyProfile({...myProfile, pricePerSession: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-8 bg-background/30 p-8 rounded-[3rem] border border-border">
                  <div className="flex justify-between items-center px-4">
                    <h3 className="text-2xl font-black uppercase tracking-tighter italic">Teaching Slots</h3>
                    <button 
                      type="button" 
                      onClick={addAvailabilitySlot}
                      className="bg-primary/10 text-primary px-6 py-2 rounded-full font-black flex items-center gap-2 hover:bg-primary hover:text-black transition-all"
                    >
                      <Plus size={18} /> Add New Slot
                    </button>
                  </div>
                  
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-4 custom-scrollbar-lg">
                    {myProfile.availability.map((slot, idx) => (
                      <div key={idx} className="flex flex-col md:flex-row gap-4 bg-background p-6 rounded-[2rem] border-2 border-border group relative items-center shadow-lg">
                        <input 
                          type="date" required 
                          className="flex-1 bg-secondary p-4 rounded-2xl outline-none focus:ring-2 ring-primary/30 font-black text-xs"
                          value={slot.date.split('T')[0]}
                          onChange={(e) => {
                            const newSlots = [...myProfile.availability];
                            newSlots[idx].date = e.target.value;
                            setMyProfile({...myProfile, availability: newSlots});
                          }}
                        />
                         <div className="flex items-center gap-2 flex-1">
                          <input 
                            type="time" required 
                            className="w-full bg-secondary p-4 rounded-2xl outline-none focus:ring-2 ring-primary/30 font-black text-xs"
                            value={slot.startTime}
                            onChange={(e) => {
                              const newSlots = [...myProfile.availability];
                              newSlots[idx].startTime = e.target.value;
                              setMyProfile({...myProfile, availability: newSlots});
                            }}
                          />
                          <span className="font-black text-muted-foreground opacity-30">TO</span>
                          <input 
                            type="time" required 
                            className="w-full bg-secondary p-4 rounded-2xl outline-none focus:ring-2 ring-primary/30 font-black text-xs"
                            value={slot.endTime}
                            onChange={(e) => {
                              const newSlots = [...myProfile.availability];
                              newSlots[idx].endTime = e.target.value;
                              setMyProfile({...myProfile, availability: newSlots});
                            }}
                          />
                        </div>
                        <button 
                          type="button"
                          onClick={() => removeAvailabilitySlot(idx)}
                          className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-xl shadow-red-500/20"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-6 bg-primary text-black font-black rounded-[2.5rem] shadow-[0_20px_50px_rgba(var(--primary)/0.3)] hover:translate-y-[-4px] active:translate-y-[2px] transition-all text-xl"
                >
                  Confirm & Update My Coaching Profile
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Booking Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/95 backdrop-blur-2xl">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-secondary/80 w-full max-w-lg border-2 border-border rounded-[3.5rem] p-12 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowBookingModal(null)}
                className="absolute top-10 right-10 p-3 rounded-2xl hover:bg-secondary text-muted-foreground transition-all"
              >
                <X size={28} />
              </button>
              
              <div className="text-center mb-12">
                <div className="w-24 h-24 bg-primary text-black rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/20 rotate-6">
                  <Award size={48} />
                </div>
                <h3 className="text-4xl font-black mb-2">Book <span className="text-primary italic">{showBookingModal.user.name}</span></h3>
                <p className="text-muted-foreground font-medium">Select a training slot from the options below.</p>
              </div>

              <div className="space-y-5 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar-lg">
                {showBookingModal.availability.map((slot, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleBookCoach(showBookingModal._id, slot)}
                    className="w-full flex items-center justify-between p-7 bg-background/50 border-2 border-border hover:border-primary hover:bg-primary/5 rounded-[2rem] transition-all group/btn"
                  >
                    <div className="text-left font-black">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar size={18} className="text-primary" />
                        <span className="text-lg">
                           {new Date(slot.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm pl-0.5">
                        <Clock size={16} /> {slot.startTime} - {slot.endTime}
                      </div>
                    </div>
                    <div className="bg-primary/10 text-primary group-hover/btn:bg-primary group-hover/btn:text-black p-3 rounded-2xl transition-all">
                       <Check size={20} />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

const Plus = ({ size, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="4" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default Coaches;

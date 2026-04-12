import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, DollarSign, Calendar, Clock, Star, Heart, Search, Check, X, ShieldAlert, Award, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Players = () => {
  const { user, token } = useAuth();
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(null);
  const [myProfile, setMyProfile] = useState({
    pricePerHour: 0,
    skillLevel: 'Beginner',
    isAvailable: true,
    availability: []
  });

  const fetchPlayers = async () => {
    try {
      const res = await fetch('/api/players', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setPlayers(data.data);
      }
    } catch (err) {
      toast.error('Failed to fetch players');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyProfile = async () => {
    try {
      const res = await fetch('/api/players/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      // If no profile yet, keep defaults
      if (data.success && data.data) {
        setMyProfile(data.data);
      }
    } catch (err) {
      console.log('No profile found yet');
    }
  };

  useEffect(() => {
    fetchPlayers();
    fetchMyProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (user && user.role === 'coach') {
      return toast.error("Once you become a Coach, you cannot register as a Player.");
    }
    try {
      const res = await fetch('/api/players/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(myProfile)
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Hire profile updated!');
        setShowProfileModal(false);
        fetchPlayers();
      }
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const handleBookPlayer = async (playerId, slot) => {
    try {
      const res = await fetch(`/api/players/${playerId}/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          date: slot.date,
          startTime: slot.startTime,
          endTime: slot.endTime
        })
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Booking request sent! Complete payment to confirm.');
        // Here we could redirect to a payment page or open a payment modal
        setShowBookingModal(null);
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error('Failed to book player');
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
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-12">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">Player <span className="text-primary">Marketplace</span></h1>
            <p className="text-muted-foreground font-medium text-lg leading-relaxed">
              Find skilled players to join your game or monetize your skills by becoming a player for hire.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => {
                if (user && user.role === 'coach') {
                  return toast.error("Once you become a Coach, you cannot register as a Player.");
                }
                setShowProfileModal(true);
              }}
              className="bg-secondary border border-border hover:border-primary text-foreground px-8 py-4 rounded-2xl font-black flex items-center gap-2 transition-all shadow-lg"
            >
              <User size={20} className="text-primary" /> Manage My Hire Profile
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {players.map((player) => (
              <motion.div
                key={player._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                className="bg-secondary/20 border border-border/50 rounded-[2.5rem] overflow-hidden group shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col"
              >
                {/* Header Info */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 bg-background border-2 border-border rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all shadow-inner">
                      <UserCheck size={32} />
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 bg-background/50 px-3 py-1 rounded-lg border border-border">
                        <Star size={14} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-bold">{player.rating || 4.5}</span>
                      </div>
                      <p className="text-[10px] font-black text-muted-foreground uppercase mt-2 tracking-widest">{player.skillLevel}</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black mb-1 text-foreground">
                    {player.user.name}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-6">
                    {player.totalMatchesPlayed || 12} matches played
                  </p>

                  <div className="flex items-center gap-2 mb-8 bg-primary/10 w-fit px-4 py-2 rounded-xl">
                    <DollarSign size={18} className="text-primary" />
                    <span className="text-xl font-black text-primary">₹{player.pricePerHour}</span>
                    <span className="text-xs font-bold text-muted-foreground">/hr</span>
                  </div>

                  <button 
                    onClick={() => setShowBookingModal(player)}
                    disabled={player.user._id === user._id}
                    className="w-full py-4 bg-primary text-black font-black rounded-2xl transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:grayscale"
                  >
                    {player.user._id === user._id ? 'This is You' : 'Book for a Match'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Profile Management Modal */}
        {showProfileModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto pt-20">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-secondary/90 w-full max-w-2xl border border-border/50 rounded-[2.5rem] p-10 shadow-2xl relative my-10"
            >
              <button 
                onClick={() => setShowProfileModal(false)}
                className="absolute top-8 right-8 p-3 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all text-muted-foreground"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-4xl font-black mb-2">Hire <span className="text-primary">Profile</span></h2>
              <p className="text-muted-foreground font-medium mb-10">Set your price and availability to get hired.</p>
              
              <form onSubmit={handleUpdateProfile} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-black text-foreground uppercase tracking-widest ">Price per hour (₹)</label>
                    <input 
                      type="number" required 
                      className="w-full bg-background border-2 border-border p-5 rounded-2xl focus:border-primary outline-none transition-all font-black text-xl"
                      value={myProfile.pricePerHour}
                      onChange={(e) => setMyProfile({...myProfile, pricePerHour: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-black text-foreground uppercase tracking-widest">Skill Level</label>
                    <select
                      className="w-full bg-background border-2 border-border p-5 rounded-2xl focus:border-primary outline-none transition-all font-bold appearance-none"
                      value={myProfile.skillLevel}
                      onChange={(e) => setMyProfile({...myProfile, skillLevel: e.target.value})}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-secondary p-6 rounded-3xl border border-border">
                  <div className={`w-14 h-8 rounded-full relative cursor-pointer transition-all ${myProfile.isAvailable ? 'bg-primary' : 'bg-muted-foreground/30'}`}
                    onClick={() => setMyProfile({...myProfile, isAvailable: !myProfile.isAvailable})}
                  >
                    <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all ${myProfile.isAvailable ? 'left-7' : 'left-1'}`} />
                  </div>
                  <div>
                    <h4 className="font-black">Available for Hire</h4>
                    <p className="text-xs font-bold text-muted-foreground">Toggle to show or hide your profile in the marketplace.</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-black uppercase tracking-tighter">My Availability</h3>
                    <button 
                      type="button" 
                      onClick={addAvailabilitySlot}
                      className="text-primary font-black flex items-center gap-1 hover:underline"
                    >
                      <Plus size={18} /> Add Slot
                    </button>
                  </div>
                  
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {myProfile.availability.map((slot, idx) => (
                      <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-background/50 p-6 rounded-2xl border border-border group relative">
                        <input 
                          type="date" required 
                          className="w-full bg-background border border-border p-3 rounded-xl focus:border-primary outline-none text-xs font-bold"
                          value={slot.date.split('T')[0]}
                          onChange={(e) => {
                            const newSlots = [...myProfile.availability];
                            newSlots[idx].date = e.target.value;
                            setMyProfile({...myProfile, availability: newSlots});
                          }}
                        />
                        <input 
                          type="time" required 
                          className="w-full bg-background border border-border p-3 rounded-xl focus:border-primary outline-none text-xs font-bold"
                          value={slot.startTime}
                          onChange={(e) => {
                            const newSlots = [...myProfile.availability];
                            newSlots[idx].startTime = e.target.value;
                            setMyProfile({...myProfile, availability: newSlots});
                          }}
                        />
                        <input 
                          type="time" required 
                          className="w-full bg-background border border-border p-3 rounded-xl focus:border-primary outline-none text-xs font-bold"
                          value={slot.endTime}
                          onChange={(e) => {
                            const newSlots = [...myProfile.availability];
                            newSlots[idx].endTime = e.target.value;
                            setMyProfile({...myProfile, availability: newSlots});
                          }}
                        />
                        <button 
                          type="button"
                          onClick={() => removeAvailabilitySlot(idx)}
                          className="md:absolute -right-2 -top-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                    {myProfile.availability.length === 0 && (
                      <p className="text-center text-muted-foreground font-bold py-6 italic">No availability slots added yet.</p>
                    )}
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-5 bg-primary text-black font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <Check size={20} /> Save My Profile
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Booking Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-secondary/90 w-full max-w-lg border border-border/50 rounded-[2.5rem] p-10 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowBookingModal(null)}
                className="absolute top-8 right-8 p-3 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all text-muted-foreground"
              >
                <X size={24} />
              </button>
              
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                  <UserCheck size={40} />
                </div>
                <h3 className="text-3xl font-black mb-2">Book <span className="text-primary">{showBookingModal.user.name}</span></h3>
                <p className="text-muted-foreground font-bold italic tracking-wider uppercase text-[10px]">Select Available Slot</p>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {showBookingModal.availability.map((slot, idx) => (
                  <div key={idx} className="flex items-center justify-between p-6 bg-background border-2 border-border hover:border-primary rounded-3xl transition-all group">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 font-black text-sm">
                        <Calendar size={16} className="text-primary" />
                        {new Date(slot.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-2 font-bold text-xs text-muted-foreground">
                        <Clock size={16} className="text-primary" />
                        {slot.startTime} - {slot.endTime}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleBookPlayer(showBookingModal._id, slot)}
                      className="px-6 py-3 bg-secondary hover:bg-primary hover:text-black rounded-xl font-black text-xs transition-all border border-border group-hover:border-primary"
                    >
                      Book Slot
                    </button>
                  </div>
                ))}
                {showBookingModal.availability.length === 0 && (
                  <div className="py-10 text-center opacity-40 grayscale flex flex-col items-center">
                    <ShieldAlert size={48} className="mb-4" />
                    <p className="font-black text-lg">No Slots Available</p>
                    <p className="text-xs font-bold">This player hasn't listed any availability yet.</p>
                  </div>
                )}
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
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default Players;

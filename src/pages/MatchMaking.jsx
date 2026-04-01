import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Calendar, Clock, Trophy, Check, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const MatchMaking = () => {
  const { user, token } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    courtNumber: '',
    skillLevel: 'Beginner',
    requiredPlayers: 1
  });

  const fetchMatches = async () => {
    try {
      const res = await fetch('/api/matches', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setMatches(data.data);
      }
    } catch (err) {
      toast.error('Failed to fetch matches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleCreateMatch = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/matches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Match request created!');
        setShowCreateModal(false);
        fetchMatches();
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error('Something went wrong');
    }
  };

  const handleJoinMatch = async (matchId) => {
    try {
      const res = await fetch(`/api/matches/${matchId}/join`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Joined successfully!');
        fetchMatches();
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error('Failed to join match');
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Match <span className="text-primary">Making</span></h1>
            <p className="text-muted-foreground font-medium text-lg">Find players to play with and grow your community.</p>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-accent transition-all shadow-xl shadow-primary/20"
          >
            <Plus size={20} /> Create Request
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {matches.map((match) => (
                <motion.div
                  key={match._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5 }}
                  className="bg-secondary/30 border border-border/50 rounded-3xl p-6 flex flex-col relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-12 translate-x-12 blur-2xl group-hover:bg-primary/10 transition-colors" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center text-primary">
                        <Users size={24} />
                      </div>
                      <div>
                        <h3 className="font-black text-lg">{match.user.name}</h3>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Host</p>
                      </div>
                    </div>
                    <div className="bg-primary/20 text-primary text-xs font-black px-3 py-1.5 rounded-lg border border-primary/20">
                      {match.skillLevel}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-muted-foreground font-semibold">
                      <Calendar size={18} className="text-primary" />
                      <span>{new Date(match.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground font-semibold">
                      <Clock size={18} className="text-primary" />
                      <span>{match.time}</span>
                    </div>
                    {match.courtNumber && (
                      <div className="flex items-center gap-3 text-muted-foreground font-semibold">
                        <Trophy size={18} className="text-primary" />
                        <span>Court {match.courtNumber}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-auto">
                    <div className="flex justify-between items-center mb-4 text-sm font-bold">
                      <span className="text-muted-foreground">Players Joined:</span>
                      <span className="text-foreground">{match.joinedPlayers.length} / {match.requiredPlayers}</span>
                    </div>
                    <div className="w-full h-2 bg-background rounded-full overflow-hidden mb-6">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(match.joinedPlayers.length / match.requiredPlayers) * 100}%` }}
                        className="h-full bg-primary"
                      />
                    </div>

                    <button 
                      onClick={() => handleJoinMatch(match._id)}
                      disabled={match.user._id === user._id || match.joinedPlayers.includes(user._id)}
                      className="w-full py-4 bg-background border-2 border-primary/20 hover:border-primary text-foreground font-black rounded-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                    >
                      {match.joinedPlayers.includes(user._id) ? (
                        <><Check size={18} /> Joined</>
                      ) : match.user._id === user._id ? (
                        'Your Request'
                      ) : (
                        <>Join Match <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {matches.length === 0 && (
              <div className="col-span-full text-center py-20 bg-secondary/20 rounded-3xl border-2 border-dashed border-border">
                <Users size={48} className="mx-auto text-muted-foreground mb-4 opacity-30" />
                <h3 className="text-xl font-black mb-2 opacity-50">No Open Matches</h3>
                <p className="text-muted-foreground">Be the first to create a match request!</p>
              </div>
            )}
          </div>
        )}

        {/* Create Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-secondary/90 w-full max-w-lg border border-border/50 rounded-[2.5rem] p-8 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowCreateModal(false)}
                className="absolute top-6 right-6 p-2 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all text-muted-foreground"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-3xl font-black mb-8">New <span className="text-primary">Match</span></h2>
              
              <form onSubmit={handleCreateMatch} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Date</label>
                    <input 
                      type="date" required 
                      className="w-full bg-background border-2 border-border p-4 rounded-xl focus:border-primary outline-none transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Time</label>
                    <input 
                      type="time" required 
                      className="w-full bg-background border-2 border-border p-4 rounded-xl focus:border-primary outline-none transition-all"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Skill Level</label>
                  <div className="flex gap-2">
                    {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setFormData({...formData, skillLevel: level})}
                        className={`flex-1 p-3 rounded-xl font-bold border-2 transition-all ${
                          formData.skillLevel === level 
                            ? 'bg-primary border-primary text-black' 
                            : 'border-border text-muted-foreground hover:border-primary/50'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Players Needed</label>
                    <input 
                      type="number" min="1" required 
                      className="w-full bg-background border-2 border-border p-4 rounded-xl focus:border-primary outline-none transition-all"
                      value={formData.requiredPlayers}
                      onChange={(e) => setFormData({...formData, requiredPlayers: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Court # (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full bg-background border-2 border-border p-4 rounded-xl focus:border-primary outline-none transition-all"
                      value={formData.courtNumber}
                      onChange={(e) => setFormData({...formData, courtNumber: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 bg-primary text-black font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all mt-4"
                >
                  Create Match Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

// Internal Arrow icon component to avoid importing duplicate Lucide components if needed
const ArrowRight = ({ size, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default MatchMaking;

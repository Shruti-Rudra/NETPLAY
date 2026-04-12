import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const items = [
  { id: 1, name: 'Court 1', type: 'Professional Mat' },
  { id: 2, name: 'Court 2', type: 'Professional Mat' },
  { id: 3, name: 'Court 3', type: 'Wooden Elite' },
  { id: 4, name: 'Court 4', type: 'Wooden Elite' },
];

const timeSlots = [
  '06:00 - 07:00', '07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00',
  '17:00 - 18:00', '18:00 - 19:00', '19:00 - 20:00', '20:00 - 21:00'
];

const BookCourt = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user === null) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleBooking = async () => {
    if (!selectedCourt || !selectedSlot || !user) return;

    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const [startTime, endTime] = selectedSlot.split(' - ');
      // Calculate duration in hours from the time slot
      const [startHour] = startTime.split(':').map(Number);
      const [endHour] = endTime.split(':').map(Number);
      const duration = endHour - startHour;
      // Price: 300 per hour per court (simple calculation)
      const totalPrice = duration * 300;

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          courtNumber: selectedCourt.id,
          date: selectedDate,
          startTime,
          endTime,
          duration,
          totalPrice
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        alert(data.error || 'Booking failed');
      }
    } catch (err) {
      alert('Network error - please try again');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center bg-background">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
           <CheckCircle2 size={80} className="text-primary mx-auto mb-6" />
           <h2 className="text-3xl font-black mb-2">Booking Confirmed!</h2>
           <p className="text-muted-foreground">Redirecting to your dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black mb-8">Book a Court 🏸</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <section>
              <h3 className="text-sm font-black uppercase text-primary mb-4 tracking-widest">1. Select Court</h3>
              <div className="grid grid-cols-2 gap-4">
                 {items.map(court => (
                   <button 
                    key={court.id}
                    onClick={() => setSelectedCourt(court)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${selectedCourt?.id === court.id ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border/50 hover:border-primary/30 bg-secondary/30'}`}
                   >
                     <p className="font-black">{court.name}</p>
                     <p className="text-xs text-muted-foreground font-bold">{court.type}</p>
                   </button>
                 ))}
              </div>
            </section>

            <section>
              <h3 className="text-sm font-black uppercase text-primary mb-4 tracking-widest">2. Select Date</h3>
              <input 
                type="date" 
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-secondary/30 border-2 border-border/50 rounded-2xl p-4 font-bold focus:outline-none focus:border-primary"
              />
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-sm font-black uppercase text-primary mb-4 tracking-widest">3. Pick Time Slot</h3>
              <div className="grid grid-cols-2 gap-3">
                 {timeSlots.map(slot => (
                   <button 
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-3 px-2 rounded-xl border-2 text-center text-sm font-bold transition-all ${selectedSlot === slot ? 'border-primary bg-primary/5' : 'border-border/30 hover:border-primary/20 bg-secondary/10'}`}
                   >
                     {slot}
                   </button>
                 ))}
              </div>
            </section>

            <button 
              disabled={!selectedCourt || !selectedSlot || loading}
              onClick={handleBooking}
              className="w-full bg-primary text-primary-foreground font-black py-5 rounded-3xl flex items-center justify-center gap-3 shadow-xl hover:shadow-primary/30 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? 'Processing...' : <>Confirm Booking <ChevronRight size={20}/></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCourt;

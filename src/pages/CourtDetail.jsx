import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ArrowLeft, Star, Clock } from 'lucide-react';
import { courtsData } from '../data/courts';

const CourtDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const court = courtsData.find(c => c.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!court) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h2 className="text-2xl font-bold mb-4">Court Not Found</h2>
        <button onClick={() => navigate('/courts')} className="text-primary hover:underline">Go back to Courts</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        <button 
          onClick={() => navigate('/courts')}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to all courts
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header Image */}
          <div className="rounded-3xl overflow-hidden h-[400px] md:h-[500px] mb-12 relative shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent z-10" />
            <img src={court.image} alt={court.name} className="w-full h-full object-cover" />
            <div className="absolute bottom-8 left-8 z-20">
              <div className="bg-primary text-primary-foreground text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
                {court.type}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white">{court.name}</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h2 className="text-2xl font-black mb-4">About this Court</h2>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                  {court.description}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Facilities Included</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {court.facilities.map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-secondary/30 p-4 rounded-xl border border-border/50">
                      <CheckCircle2 size={20} className="text-primary" />
                      <span className="font-bold">{fac}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar Pricing & Booking */}
            <div>
              <div className="bg-secondary/20 border-2 border-border/50 rounded-3xl p-8 sticky top-32 shadow-xl">
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-border/50">
                  <div>
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Price</h3>
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-black text-primary">₹{court.price}</span>
                      <span className="font-bold mb-1">/hour</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-black text-xl">{court.rating}</span>
                    </div>
                    <span className="text-xs font-bold text-muted-foreground underline">{court.reviews} reviews</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-sm font-bold">
                    <Clock size={18} className="text-muted-foreground" />
                    Open 06:00 AM - 10:00 PM
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold">
                    <CheckCircle2 size={18} className="text-green-500" />
                    Instant Confirmation
                  </li>
                </ul>

                <button 
                  onClick={() => navigate('/book')}
                  className="w-full bg-primary text-primary-foreground font-black py-4 rounded-xl hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group"
                >
                  Book This Court <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CourtDetail;

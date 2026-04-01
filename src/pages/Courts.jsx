import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { courtsData } from '../data/courts';

const Courts = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Our Premium <span className="text-primary">Courts</span></h1>
          <p className="text-muted-foreground font-medium max-w-2xl mx-auto text-lg">
            Choose from our selection of BWF-approved synthetic mats and classic maple wood courts based on your playing preference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {courtsData.map((court) => (
            <motion.div 
              key={court.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-secondary/30 border border-border/50 rounded-3xl overflow-hidden group hover:border-primary/50 transition-all shadow-lg flex flex-col"
            >
              <div className="h-64 relative overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-background/90 backdrop-blur-md text-foreground border border-border text-xs font-black uppercase px-4 py-2 rounded-xl">
                  {court.type}
                </div>
                <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground text-sm font-black px-4 py-2 rounded-xl shadow-lg">
                  ₹{court.price}/hr
                </div>
                <img 
                  src={court.image} 
                  alt={court.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">{court.name}</h3>
                  <div className="flex items-center gap-1 bg-background px-2 py-1 rounded-lg">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold">{court.rating}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground font-medium mb-6 line-clamp-2">
                  {court.description}
                </p>

                <div className="mt-auto flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => navigate(`/courts/${court.id}`)}
                    className="flex-1 py-3 border-2 border-primary/20 hover:border-primary text-foreground font-bold rounded-xl transition-all"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => navigate('/book')}
                    className="flex-1 py-3 bg-primary text-primary-foreground font-black rounded-xl hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                  >
                    Book Now <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courts;

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { courtsData } from '../data/courts';

const Blog = () => {
  const navigate = useNavigate();

  return (
    <section id="blog" className="py-24 bg-background transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16"
        >
          <div>
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Explore Facilities</h4>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground">
              Choose Your <span className="text-primary">Court</span>
            </h2>
          </div>
          <button 
            onClick={() => navigate('/courts')}
            className="hidden md:flex bg-transparent text-foreground border-2 border-border hover:border-primary hover:bg-primary/10 py-3 px-8 rounded-full font-bold transition-all items-center gap-2 group"
          >
            View All Courts
            <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courtsData.slice(0, 3).map((court, idx) => (
            <motion.div 
              key={court.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => navigate(`/courts/${court.id}`)}
              className="bg-secondary/20 rounded-3xl overflow-hidden group cursor-pointer border-2 border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="h-56 relative overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-background/90 backdrop-blur-md text-foreground border border-border/50 text-xs font-black uppercase px-4 py-2 rounded-xl shadow-md">
                  {court.type}
                </div>
                <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground text-sm font-black px-3 py-1 rounded-xl shadow-lg">
                  ₹{court.price}/hr
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={court.image} 
                  alt={court.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                    {court.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-background/50 px-2 py-1 rounded-md">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold">{court.rating}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground font-medium mb-6 line-clamp-2 leading-relaxed flex-grow">
                  {court.description}
                </p>
                
                <div className="pt-4 border-t border-border/50 flex justify-between items-center">
                  <span className="text-foreground font-bold text-sm flex items-center gap-2 group/btn group-hover:text-primary transition-colors">
                    View Details 
                    <ArrowRight size={16} className="text-primary group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-10 md:hidden">
          <button 
            onClick={() => navigate('/courts')}
            className="w-full bg-secondary text-foreground border border-border hover:bg-primary/10 hover:border-primary py-4 rounded-xl font-bold transition-all flex justify-center items-center gap-2 group shadow-sm"
          >
            View All Courts
            <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;

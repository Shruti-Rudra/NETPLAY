import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Trophy, Dumbbell, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEFAULT_SERVICES, SERVICES_STORAGE_KEY } from '../data/services';

const Services = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [services] = useState(() => {
    try {
      const raw = localStorage.getItem(SERVICES_STORAGE_KEY);
      if (!raw) return DEFAULT_SERVICES;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SERVICES;
    } catch {
      return DEFAULT_SERVICES;
    }
  });

  const MotionDiv = motion.div;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const cardsX = useTransform(scrollYProgress, [0, 1], ["15%", "-25%"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0, 1, 0]);

  const getIcon = (iconName) => {
    if (iconName === 'trophy') return <Trophy size={32} className="text-primary" />;
    if (iconName === 'dumbbell') return <Dumbbell size={32} className="text-primary" />;
    return <Activity size={32} className="text-primary" />;
  };

  return (
    <section id="facilities" className="py-24 bg-secondary/10 relative overflow-hidden transition-colors duration-500" ref={containerRef}>
      <MotionDiv style={{ opacity }} className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Facilities</h4>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight text-foreground mb-4">
              Premium Services For <br />
              <span className="text-primary">Every Player</span>
            </h2>
          </div>
          <button 
            onClick={() => navigate('/facilities')}
            className="hidden md:flex bg-background border border-border hover:border-primary text-foreground py-3 px-6 rounded-full transition-all items-center gap-2 group shadow-md hover:shadow-primary/30 font-bold"
          >
            View All Facilities
            <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </MotionDiv>

      {/* Horizontal Scrolling Cards */}
      <div className="w-full overflow-hidden pb-16">
        <motion.div 
          className="flex gap-8 px-4 sm:px-8 md:px-16 w-max"
          style={{ x: cardsX }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -15, scale: 1.02 }}
              className="w-[350px] sm:w-[400px] bg-background border border-border rounded-3xl overflow-hidden group shadow-xl hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="h-56 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-black/30 dark:bg-black/10 group-hover:bg-transparent transition-all z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 w-14 h-14 bg-background/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                  {getIcon(service.icon)}
                </div>
              </div>
              
              {/* Content Box */}
              <div className="p-8">
                <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-medium mb-6 line-clamp-3 leading-relaxed">
                  {service.description}
                </p>
                
                <button 
                  onClick={() => navigate('/facilities')}
                  className="text-foreground border border-border bg-secondary/40 font-bold px-4 py-2 rounded-xl flex items-center gap-2 group/btn hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all w-full justify-center"
                >
                  Learn More 
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
          
          {/* Admin "Add More" Placeholder (only for admin users) */}
          {user?.role === 'admin' && (
            <motion.div
              whileHover={{ y: -10 }}
              onClick={() => navigate('/admin/services')}
              className="w-[350px] sm:w-[400px] border-4 border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group shadow-sm hover:shadow-xl hover:shadow-primary/20 bg-background/50 backdrop-blur-sm"
            >
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all shadow-inner">
                <span className="text-4xl font-black text-foreground group-hover:text-primary">+</span>
              </div>
              <h3 className="text-2xl font-black">Add New Service</h3>
              <p className="text-sm font-medium mt-2">Admin Only</p>
            </motion.div>
          )}
        </motion.div>
      </div>
      
      <div className="container mx-auto px-4 mt-8 md:hidden">
        <button 
          onClick={() => navigate('/facilities')}
          className="w-full bg-background border border-border hover:border-primary hover:bg-primary/10 text-foreground font-bold py-4 rounded-xl transition-all flex justify-center items-center gap-2 group shadow-md"
        >
            View All Facilities
            <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Services;

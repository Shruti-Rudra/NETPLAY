import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Dumbbell, Activity, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_SERVICES, SERVICES_STORAGE_KEY } from '../data/services';

const Facilities = () => {
  const navigate = useNavigate();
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

  const getIcon = (iconName) => {
    if (iconName === 'trophy') return <Trophy size={40} className="text-primary" />;
    if (iconName === 'dumbbell') return <Dumbbell size={40} className="text-primary" />;
    return <Activity size={40} className="text-primary" />;
  };

  const getFeatures = (title) => {
    if (title.includes('Court')) {
      return ['BWF Approved', 'Wooden & Synthetic', 'Glare-free LED', 'Non-slip Mats'];
    }
    if (title.includes('Coaching')) {
      return ['Certified Coaches', 'Multiple Batches', 'Kids & Adults', 'Tournament Prep'];
    }
    return ['Fitness Zone', 'Strength Training', 'Steam & Sauna', 'Expert Trainers'];
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-bold tracking-wider uppercase mb-2"
          >
            Our Offerings
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6"
          >
            Premium <span className="text-primary">Facilities</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground font-medium max-w-3xl mx-auto text-lg leading-relaxed"
          >
            We provide world-class badminton facilities and expert training services designed to help you reach your peak performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:gap-20">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
            >
              {/* Image Container */}
              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-4 bg-primary/20 rounded-[3rem] blur-2xl z-0" />
                <div className="relative h-[300px] sm:h-[450px] w-full rounded-[2.5rem] overflow-hidden border border-border/50 shadow-2xl z-10">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute top-6 right-6 z-20 w-16 h-16 bg-background/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center">
                    {getIcon(service.icon)}
                  </div>
                </div>
              </div>

              {/* Content Box */}
              <div className="w-full lg:w-1/2 flex flex-col space-y-6">
                <div className="inline-flex items-center gap-2 text-primary font-bold">
                  <span className="w-8 h-[2px] bg-primary" />
                  <span>Feature 0{index + 1}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-foreground">
                  {service.title}
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {getFeatures(service.title).map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-2 group">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                        <CheckCircle2 size={14} className="text-primary group-hover:text-primary-foreground" />
                      </div>
                      <span className="font-semibold text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-8">
                  <button 
                    onClick={() => navigate('/book')}
                    className="bg-primary text-primary-foreground py-4 px-10 rounded-2xl font-black transition-all hover:bg-accent shadow-xl shadow-primary/20 flex items-center gap-3 group w-full sm:w-auto justify-center"
                  >
                    Get Started Now
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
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

export default Facilities;

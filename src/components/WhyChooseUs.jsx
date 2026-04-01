import React from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Zap, CircleDollarSign } from 'lucide-react';

const WhyChooseUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, type: 'spring', stiffness: 100 } },
  };

  const reasons = [
    {
      icon: <Star size={24} />,
      title: "Professional Wooden Courts",
      desc: "BWF-approved maple wood flooring with shock-absorbing synthetic mats for zero knee impact."
    },
    {
      icon: <Shield size={24} />,
      title: "Certified Coaches",
      desc: "Learn from former national players and BWF certified coaches with proven track records."
    },
    {
      icon: <Zap size={24} />,
      title: "Tournament Level Lighting",
      desc: "Anti-glare, 1000+ lux LED lighting positioned perfectly so you never lose sight of the shuttle."
    },
    {
      icon: <CircleDollarSign size={24} />,
      title: "Affordable Memberships",
      desc: "Premium experience without the premium price tag. Flexible monthly and annual plans."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-background transition-colors duration-500">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2"
          >
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Why Choose Us</h4>
            <h2 className="text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight">
              Push Your Limits With <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Premium Setup
              </span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg font-medium">
              We aren't just another turf. We are a dedicated badminton facility 
              engineered for performance, safety, and the ultimate sporting community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, idx) => (
                <motion.div key={idx} variants={itemVariants} className="flex flex-col gap-4 group p-4 rounded-2xl hover:bg-secondary/30 transition-colors border border-transparent hover:border-border">
                  <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all shadow-md group-hover:shadow-[0_0_20px_rgba(var(--primary)/0.4)] group-hover:rotate-6">
                    {reason.icon}
                  </div>
                  <h4 className="text-xl font-black text-foreground group-hover:text-primary transition-colors">
                    {reason.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                    {reason.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Images (Parallax Shapes) */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.8, x: 50 }}
             whileInView={{ opacity: 1, scale: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, type: "spring" }}
             className="w-full lg:w-1/2 relative h-[600px] hidden lg:block"
          >
             <motion.div 
                whileHover={{ scale: 1.05, rotate: 0 }}
                className="absolute top-10 right-0 w-[70%] h-[80%] rounded-3xl overflow-hidden glass-card p-3 transform rotate-3 transition-transform duration-500 z-10 hover:z-30 cursor-pointer shadow-2xl"
             >
                <img src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Action" className="w-full h-full object-cover rounded-2xl" />
             </motion.div>
             <motion.div 
               animate={{ y: [0, -30, 0] }}
               transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
               className="absolute bottom-10 left-0 w-[55%] h-[50%] rounded-3xl overflow-hidden glass-card p-2 z-20 cursor-pointer hover:z-30 shadow-2xl"
             >
                <img src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Shuttle" className="w-full h-full object-cover rounded-2xl" />
             </motion.div>
             
             {/* Racket abstract swing motion */}
             <motion.div 
               animate={{ rotate: [-10, 20, -10] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute top-1/2 left-1/2 opacity-20 pointer-events-none -z-10 text-primary"
             >
                 <svg width="250" height="250" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <circle cx="12" cy="7" r="5" />
                    <line x1="12" y1="12" x2="12" y2="22" strokeWidth="1" />
                    <line x1="12" y1="22" x2="14" y2="22" strokeWidth="1" />
                 </svg>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

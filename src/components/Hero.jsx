import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image & Overlay with Parallax */}
      <motion.div 
        style={{ y: yBackground }}
        className="absolute inset-0 z-0 origin-top"
      >
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          }}
        />
        <div className="absolute inset-0 bg-background/80 dark:bg-background/90 bg-gradient-to-t from-background via-background/70 to-transparent transition-colors duration-500" />
      </motion.div>

      {/* Floating Badminton Element (Shuttlecock abstract shape) */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/4 right-[10%] z-20 opacity-30 pointer-events-none hidden md:block"
      >
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
          <path d="M12 2L12 10" />
          <path d="M12 10C16 10 20 14 20 22C12 20 12 20 12 20C12 20 12 20 4 22C4 14 8 10 12 10Z" />
          <path d="M12 10C10 10 8 12 8 15" />
          <path d="M12 10C14 10 16 12 16 15" />
          <circle cx="12" cy="5" r="3" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ y: yContent, opacity: opacityContent }}
        className="container relative z-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex flex-col items-center gap-6"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm bg-secondary/80 dark:bg-secondary/40 backdrop-blur-md border border-border/50 px-5 py-2 rounded-full inline-block shadow-lg">
            The Ultimate Sports Experience
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground leading-none tracking-tighter mb-4 text-glow">
            WORLD CLASS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">BADMINTON TURF</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed font-medium">
            Experience premium indoor badminton. Professional wooden courts, tournament-level LED lighting, and expert coaching facilities designed for players of all levels.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/book" className="bg-primary text-primary-foreground hover:bg-accent font-black py-4 px-8 rounded-full transition-all box-glow-hover flex items-center justify-center gap-2 group shadow-xl hover:shadow-primary/50">
              Book a Court
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="/#pricing" className="bg-secondary/50 backdrop-blur-sm border border-border text-foreground hover:bg-secondary hover:border-primary font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg">
              <ShieldCheck size={20} className="text-primary" />
              Membership Plans
            </a>
          </div>
        </motion.div>
        
        {/* Statistics/Highlights floating */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 w-full"
        >
          {[ 
            { icon: Users, label: 'Active Players', value: '2,500+' },
            { icon: Users, label: 'BWF Standard Courts', value: '12' },
            { icon: ShieldCheck, label: 'Certified Coaches', value: '15' },
            { icon: Users, label: 'Daily Tournaments', value: '2' },
          ].map((stat, i) => (
            <div key={i} className="bg-secondary/70 backdrop-blur-md border border-border/50 shadow-lg rounded-2xl p-5 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <span className="text-3xl font-black text-primary mb-1 drop-shadow-md">{stat.value}</span>
              <span className="text-sm text-foreground/70 font-bold uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-primary"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

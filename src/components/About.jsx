import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imageParallax = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    "Professional BWF Standard Wooden Courts",
    "Tournament-Level LED Lighting System",
    "Expert Coaching & Training Facility",
    "Shock-Absorbing Synthetic Floor Mats",
    "Premium Changing Rooms & Showers"
  ];

  return (
    <section id="about" ref={containerRef} className="py-24 bg-background relative overflow-hidden transition-colors duration-500">
      {/* Decorative gradient blob with Scroll effect */}
      <motion.div
        style={{ y: blobY }}
        className="absolute top-10 left-0 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[100px] -z-10"
      />

      {/* Another floating badminton icon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute bottom-20 right-10 opacity-10 pointer-events-none -z-10"
      >
        <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2C12 2 15 8 15 12C15 16 12 22 12 22" />
          <path d="M12 2C12 2 9 8 9 12C9 16 12 22 12 22" />
          <path d="M2 12H22" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left Side: Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative min-h-[500px]"
          >
            {/* Main Image */}
            <motion.div
              style={{ y: imageParallax }}
              className="absolute top-0 right-10 w-[80%] h-[400px] z-10 rounded-[2rem] overflow-hidden border-4 border-background shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Badminton Match"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Secondary Image Overlapping */}
            <motion.div
              style={{ y: useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]) }}
              className="absolute bottom-0 left-0 w-[60%] h-[300px] z-20 rounded-[2rem] overflow-hidden border-8 border-background shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Player serving"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-20 right-4 z-30 glass-card p-4 rounded-2xl flex items-center gap-4 bg-background/90"
            >
              <div className="bg-primary text-primary-foreground font-black text-2xl p-3 rounded-xl shadow-lg shadow-primary/30">10+</div>
              <div className="text-sm font-bold leading-tight text-foreground uppercase">Years of<br />Experience</div>
            </motion.div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2 flex flex-col items-start relative z-10"
          >
            <motion.h4 variants={itemVariants} className="text-primary font-bold tracking-widest uppercase mb-2">
              About NetPlay
            </motion.h4>
            <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl font-black mb-6 leading-tight text-foreground">
              Experience Premium <br /><span className="text-primary italic">Indoor Badminton</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-muted-foreground text-lg mb-8 leading-relaxed font-medium">
              Welcome to NetPlay, the ultimate destination for badminton enthusiasts.
              Whether you're a beginner looking to learn the sport or a professional
              gearing up for tournaments, our world-class turf offers the perfect
              environment to elevate your game.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col gap-4 mb-10 w-full">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-3 bg-secondary/30 p-3 rounded-xl border border-transparent hover:border-primary/30 transition-all cursor-pointer"
                >
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <span className="text-foreground font-bold">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              variants={itemVariants}
              onClick={() => navigate('/courts')}
              className="bg-background border-2 border-primary text-primary hover:bg-primary hover:text-black dark:text-foreground dark:hover:text-black py-4 px-8 rounded-full font-black transition-all duration-300 flex items-center gap-2 group box-glow-hover shadow-xl"
            >
              Explore Courts
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;

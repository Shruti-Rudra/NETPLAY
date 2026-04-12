import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Pro Player",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      text: "The wooden floors here are exceptional. I've played in many arenas, but the shock absorption and lighting at NetPlay are definitely BWF standard. Highly recommended for serious players.",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Desai",
      role: "Intermediate",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      text: "Booking a court is so easy and the environment is very premium. The staff is polite, the changing rooms are top-notch, and the matchmaking feature in the app is just a game changer!",
      rating: 5,
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Beginner",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      text: "Joined the weekend coaching batch. The coaches are very patient and focus heavily on footwork and technique. I've seen a massive improvement in my game within just a month.",
      rating: 4,
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden transition-colors duration-500">
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -z-10" 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Testimonials</h4>
          <h2 className="text-4xl lg:text-5xl font-black text-foreground">
            What Our <span className="text-primary">Players Say</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Slider Controls */}
          <div className="absolute top-1/2 -left-4 sm:-left-12 -translate-y-1/2 z-20">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-secondary/80 backdrop-blur-md shadow-lg border border-border/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:scale-110 active:scale-95 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 sm:-right-12 -translate-y-1/2 z-20">
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-secondary/80 backdrop-blur-md shadow-lg border border-border/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:scale-110 active:scale-95 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="overflow-hidden relative px-4 sm:px-12 py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -50 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-secondary/40 backdrop-blur-xl border-2 border-border/50 shadow-2xl rounded-[2.5rem] p-8 sm:p-12 relative"
              >
                <div className="absolute top-6 right-8 text-primary/10 dark:text-primary/20">
                  <Quote size={100} />
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                  <div className="w-32 h-32 shrink-0 rounded-full p-2 bg-gradient-to-br from-primary to-accent shadow-xl shadow-primary/20">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      className="w-full h-full object-cover rounded-full border-4 border-background"
                    />
                  </div>
                  
                  <div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={20} 
                          className={i < testimonials[currentIndex].rating ? "fill-primary text-primary" : "text-muted"} 
                        />
                      ))}
                    </div>
                    <p className="text-lg sm:text-2xl text-foreground/80 font-medium italic mb-6 leading-relaxed">
                      "{testimonials[currentIndex].text}"
                    </p>
                    <div>
                      <h4 className="text-2xl font-black text-foreground">{testimonials[currentIndex].name}</h4>
                      <p className="text-primary font-bold text-sm tracking-wide uppercase mt-1">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-primary w-10 shadow-[0_0_10px_rgba(var(--primary)/0.6)]" : "bg-border w-3 hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;

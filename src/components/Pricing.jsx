import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Pricing = () => {
  const containerRef = useRef(null);
  const { user } = useAuth();
  const MotionDiv = motion.div;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scroll left to right
  const cardsX = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);

  const plans = [
    {
      id: 1,
      name: "Basic Court Booking",
      price: "₹1000",
      duration: "/ hour",
      features: [
        "BWF Standard Wooden Court",
        "Standard LED Lighting",
        "Changing Room Access",
        "Drinking Water",
        "Bring Your Own Equipment"
      ],
      recommended: false,
    },
    {
      id: 2,
      name: "Premium Membership",
      price: "₹1,500",
      duration: "/ month",
      features: [
        "2 Hours Daily Free Play",
        "Tournament Level Lighting",
        "Free Equipment Rentals",
        "Fitness Area Access",
        "Priority Slot Booking",
        "1 Free Coaching Session"
      ],
      recommended: true,
    },
    {
      id: 3,
      name: "Pro Coaching Plan",
      price: "₹2,500",
      duration: "/ month",
      features: [
        "12 Guided Sessions/Month",
        "Personalized Training",
        "Diet & Nutrition Plan",
        "Video Analysis",
        "Premium Member Benefits",
        "Tournament Entry Free"
      ],
      recommended: false,
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-secondary/5 relative overflow-hidden transition-colors duration-500" ref={containerRef}>
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center"
      >
        <h4 className="flex items-center justify-center gap-2 text-primary font-bold tracking-wider uppercase mb-2">
          <Zap size={18} /> Pricing Plans
        </h4>
        <h2 className="text-4xl lg:text-5xl font-black text-foreground mb-4">
          Simple & Transparent <br />
          <span className="text-primary">Pricing</span>
        </h2>
        <p className="text-muted-foreground font-medium max-w-2xl mx-auto">
          Choose a plan that fits your game. Whether you play casually with friends or train for tournaments, we have the right package.
        </p>
      </MotionDiv>

      {/* Horizontal Scrolling Cards */}
      <div className="w-full overflow-hidden pb-16">
        <motion.div
          className="flex gap-8 px-4 sm:px-8 md:px-16 w-max mx-auto lg:mx-0"
          style={{ x: cardsX }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ scale: 1.03, y: -15 }}
              whileTap={{ scale: 0.98 }}
              className={`w-[320px] sm:w-[380px] rounded-[2rem] p-8 relative transition-shadow duration-300 cursor-pointer ${plan.recommended
                ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30 border-4 border-primary/20 backdrop-blur-md"
                : "bg-background border border-border shadow-lg hover:shadow-xl hover:border-primary/50"
                }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 right-8 bg-foreground text-background text-xs font-black uppercase px-6 py-2 rounded-full shadow-lg border-2 border-primary">
                  Most Popular
                </div>
              )}

              <h3 className={`text-2xl font-black mb-2 ${plan.recommended ? "text-primary-foreground" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <div className="flex items-end gap-1 mb-8">
                <span className={`text-5xl font-black ${plan.recommended ? "text-primary-foreground" : "text-primary text-glow drop-shadow-sm"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm font-bold mb-1 ${plan.recommended ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.duration}
                </span>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check size={20} strokeWidth={3} className={`shrink-0 ${plan.recommended ? "text-primary-foreground" : "text-primary"}`} />
                    <span className={`text-sm font-bold ${plan.recommended ? "text-primary-foreground/90" : "text-foreground/80"}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-xl font-black transition-all ${plan.recommended
                  ? "bg-foreground text-background hover:bg-black dark:hover:bg-white shadow-xl hover:scale-105 active:scale-95"
                  : "bg-secondary/40 text-foreground border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-sm hover:shadow-primary/40 uppercase tracking-wide"
                  }`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}

          {/* Admin "Add More" (only for admin users) */}
          {user?.role === 'admin' && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-[320px] sm:w-[380px] border-4 border-dashed border-border/50 bg-background/30 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all cursor-pointer group p-8"
            >
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all shadow-inner">
                <span className="text-4xl font-black">+</span>
              </div>
              <h3 className="text-2xl font-black text-center text-foreground group-hover:text-primary transition-colors">Customize Your<br />Packages</h3>
              <p className="mt-2 text-sm font-medium">Admin Only</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;

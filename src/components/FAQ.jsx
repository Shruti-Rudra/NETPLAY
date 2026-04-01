import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How to book a badminton court?",
      answer: "You can book a court instantly through our app or website. Simply select 'Book a Court', choose your preferred date and available slot, and complete the payment. You'll receive an instant confirmation text and email."
    },
    {
      question: "What are the opening hours?",
      answer: "NetPlay is open 7 days a week from 5:00 AM to 12:00 Midnight. Premium members get priority access to prime time slots (6 AM - 9 AM & 5 PM - 10 PM)."
    },
    {
      question: "Do you provide coaching?",
      answer: "Yes, we have certified resident coaches offering group batches and personal training. We have separate programs for kids, beginners, and advanced tournament players."
    },
    {
      question: "Do I need to bring my own equipment?",
      answer: "We recommend bringing your own non-marking shoes and racquets. However, we do rent out professional racquets and shoes at a nominal hourly fee. Shuttles can be purchased at the reception."
    },
    {
      question: "Can I cancel or reschedule my booking?",
      answer: "Bookings can be rescheduled for free up to 4 hours before your slot time. Cancellations made 12 hours prior receive a 100% refund to your NetPlay wallet."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 bg-background relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6 text-primary">
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
               className="bg-primary/10 p-4 rounded-full border-2 border-primary/20"
            >
              <MessageCircleQuestion size={40} />
            </motion.div>
          </div>
          <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Got Questions?</h4>
          <h2 className="text-4xl lg:text-5xl font-black text-foreground">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index}
              className={`border-2 rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index 
                  ? "bg-secondary/40 border-primary/50 shadow-lg shadow-primary/10" 
                  : "bg-background border-border hover:border-primary/30 shadow-sm"
              }`}
            >
              <button
                className="w-full px-6 py-6 flex items-center justify-between gap-4 text-left group"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className={`text-lg sm:text-xl font-bold transition-colors ${openIndex === index ? "text-primary" : "text-foreground group-hover:text-primary"}`}>
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                    openIndex === index ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-primary border-border group-hover:border-primary"
                  }`}
                >
                  <ChevronDown size={20} strokeWidth={3} />
                </motion.div>
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={{
                      hidden: { opacity: 0, height: 0 },
                      visible: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeInOut" } }
                    }}
                  >
                    <div className="px-6 pb-6 pt-0 text-muted-foreground font-medium leading-relaxed mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

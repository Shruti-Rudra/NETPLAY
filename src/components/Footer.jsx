import React from 'react';
import { Send, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border relative overflow-hidden transition-colors duration-500">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & About */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link to="/" className="flex items-center gap-2">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="text-black font-black text-2xl">N</span>
              </div>
              <span className="text-3xl font-black tracking-tighter text-foreground">
                NET<span className="text-primary">PLAY</span>
              </span>
            </Link>
            <p className="text-muted-foreground font-medium text-sm leading-relaxed pr-4">
              The ultimate destination for badminton enthusiasts. Professional wooden courts, elite coaching, and a premium sports community.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary hover:-translate-y-1 transition-all shadow-md">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-foreground font-black text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Quick Links
            </h4>
            <ul className="space-y-4 text-sm font-bold text-muted-foreground">
              {['About Turf', 'Facilities & Services', 'Pricing & Memberships', 'Testimonials', 'FAQ', 'Blog & News'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-foreground font-black text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Contact Us
            </h4>
            <ul className="space-y-5 text-sm font-medium text-muted-foreground">
              <li className="flex items-start gap-4 p-3 rounded-xl hover:bg-secondary/30 transition-colors border border-transparent hover:border-border">
                <div className="bg-background border border-border p-2 rounded-lg text-primary shadow-sm"><MapPin size={18} /></div>
                <span className="pt-1">123 Sports Avenue, Neo District<br/>Tech City, 400001</span>
              </li>
              <li className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/30 transition-colors border border-transparent hover:border-border">
                <div className="bg-background border border-border p-2 rounded-lg text-primary shadow-sm"><Phone size={18} /></div>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/30 transition-colors border border-transparent hover:border-border">
                <div className="bg-background border border-border p-2 rounded-lg text-primary shadow-sm"><Mail size={18} /></div>
                <span>hello@netplay.com</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-foreground font-black text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Newsletter
            </h4>
            <p className="text-sm font-medium text-muted-foreground mb-6">
              Subscribe to get updates on tournaments, exclusive offers, and badminton tips.
            </p>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-secondary border-2 border-border text-foreground px-5 py-4 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold shadow-sm"
                />
              </div>
              <button className="w-full bg-primary text-primary-foreground font-black py-4 rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/30 hover:-translate-y-1 active:scale-95 duration-200">
                Subscribe <Send size={18} />
              </button>
            </div>
          </motion.div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NetPlay - The Real Game. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cancellation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

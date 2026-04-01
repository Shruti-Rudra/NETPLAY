import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Sun, Moon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md shadow-lg border-b border-border/50 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(var(--primary)/0.5)]">
              <span className="text-primary-foreground font-black text-xl">N</span>
            </div>
            <span className="text-2xl font-black tracking-tighter">
              NET<span className="text-primary">PLAY</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/#about" className="text-sm font-semibold hover:text-primary transition-colors">About</a>
            <a href="/#facilities" className="text-sm font-semibold hover:text-primary transition-colors">Facilities</a>
            <Link to="/match-making" className="text-sm font-semibold hover:text-primary transition-colors">Matches</Link>
            <Link to="/players" className="text-sm font-semibold hover:text-primary transition-colors">Players</Link>
            <Link to="/coaches" className="text-sm font-semibold hover:text-primary transition-colors">Coaches</Link>
            <a href="/#pricing" className="text-sm font-semibold hover:text-primary transition-colors">Pricing</a>
            <Link to="/reviews" className="text-sm font-semibold hover:text-primary transition-colors">Reviews</Link>
            
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
                  {user.role === 'admin' ? 'Admin' : 'Dashboard'}
                </Link>
                <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-400 transition-colors">Sign Out</button>
              </>
            ) : (
              <Link to="/login" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">Sign In</Link>
            )}
            
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full border border-border/50 hover:border-primary hover:text-primary bg-secondary/30 transition-all"
              aria-label="Toggle Theme"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </button>

            <Link to="/book" className="bg-primary/10 text-primary border border-primary/50 hover:bg-primary hover:text-white dark:hover:text-black transition-all duration-300 px-6 py-2 rounded-full font-bold box-glow-hover inline-block">
              Book a Court
            </Link>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full border border-border/50 hover:border-primary hover:text-primary bg-secondary/30 transition-all"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {/* Mobile Menu Toggle */}
            <button
              className="text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-secondary/95 backdrop-blur-md border-b border-border p-4 shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              <a href="/#about" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="/#facilities" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Facilities</a>
              <Link to="/match-making" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Matches</Link>
              <Link to="/players" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Players</Link>
              <Link to="/coaches" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Coaches</Link>
              <a href="/#pricing" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
              <Link to="/reviews" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
              
              {user ? (
                <>
                  <Link
                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                    className="text-lg font-bold hover:text-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {user.role === 'admin' ? 'Admin' : 'Dashboard'}
                  </Link>
                  <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-lg font-bold text-red-500 hover:text-red-400 text-left">Sign Out</button>
                </>
              ) : (
                <Link to="/login" className="text-lg font-bold hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
              )}
              
              <Link to="/book" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full bg-primary text-primary-foreground transition-all duration-300 px-6 py-3 rounded-xl font-black flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                  Book a Court <ChevronRight size={18} />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

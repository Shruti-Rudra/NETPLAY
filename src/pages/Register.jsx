import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Phone, ArrowRight, Check, X, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({ 
    firstName: '', middleName: '', lastName: '', 
    email: '', phone: '', 
    password: '', confirmPassword: '',
    gender: 'Male',
    role: 'player',
    address: { country: '', state: '', city: '' },
    languages: [], hobbies: []
  });
  
  const [otherLanguage, setOtherLanguage] = useState('');
  const [otherHobby, setOtherHobby] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleAddressChange = (e) => {
    setFormData({ ...formData, address: { ...formData.address, [e.target.name]: e.target.value } });
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const arr = prev[field];
      return { ...prev, [field]: arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item] };
    });
  };

  const addCustomItem = (e, field, value, setValFn) => {
    e.preventDefault();
    if (value.trim() && !formData[field].includes(value.trim())) {
      setFormData(prev => ({ ...prev, [field]: [...prev[field], value.trim()] }));
      setValFn('');
    }
  };

  const passwordValid = {
    length: formData.password.length >= 10,
    upper: /[A-Z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[^A-Za-z0-9]/.test(formData.password)
  };

  // Dummy cascades for demo
  const states = formData.address.country === 'India' ? ['Gujarat', 'Maharashtra', 'Delhi'] : 
                 formData.address.country === 'USA' ? ['New York', 'California'] : [];
  
  const cities = formData.address.state === 'Gujarat' ? ['Ahmedabad', 'Surat', 'Rajkot'] : 
                 formData.address.state === 'Maharashtra' ? ['Mumbai', 'Pune'] : 
                 formData.address.state === 'New York' ? ['NYC', 'Buffalo'] : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      return toast.warn('Phone number must be exactly 10 digits');
    }
    if (formData.hobbies.length < 3) {
      return toast.warn('Please select at least 3 hobbies');
    }
    if (!Object.values(passwordValid).every(Boolean)) {
      return toast.warn('Password does not meet all requirements');
    }
    if (formData.password !== formData.confirmPassword) {
      return toast.warn('Passwords do not match');
    }

    setLoading(true);

    const payload = {
      firstName: formData.firstName,
      middleName: formData.middleName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      address: formData.address,
      gender: formData.gender,
      languages: formData.languages,
      hobbies: formData.hobbies,
      role: formData.role
    };

    const result = await register(payload);

    if (result.success) {
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Failed to register');
    }
    setLoading(false);
  };

  const inputClass = "w-full bg-background border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium";

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-background px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-secondary/80 backdrop-blur-xl border border-border/50 rounded-3xl p-6 md:p-10 relative z-10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-foreground mb-3">Player Registration</h2>
          <p className="text-muted-foreground font-medium text-lg">Build your full profile to join the NetPlay community.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section: Personal Info */}
          <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><UserIcon className="text-primary"/> Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">First Name *</label>
                <input type="text" maxLength="20" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className={inputClass} placeholder="Pusarla" />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Middle Name</label>
                <input type="text" maxLength="20" value={formData.middleName} onChange={(e) => setFormData({...formData, middleName: e.target.value})} className={inputClass} placeholder="Venkata" />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Last Name *</label>
                <input type="text" maxLength="20" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className={inputClass} placeholder="Sindhu" />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-bold text-foreground/80 mb-2">Gender *</label>
              <div className="flex gap-6">
                {['Male', 'Female', 'Other'].map(g => (
                  <label key={g} className="flex items-center gap-2 cursor-pointer font-medium">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.gender === g ? 'border-primary' : 'border-border'}`}>
                      {formData.gender === g && <div className="w-2.5 h-2.5 bg-primary rounded-full"/>}
                    </div>
                    <input type="radio" name="gender" value={g} className="hidden" onChange={(e) => setFormData({...formData, gender: e.target.value})} />
                    {g}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Role Selection */}
          <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <UserIcon className="text-primary"/> I want to join as...
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'player' })}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  formData.role === 'player'
                    ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/20'
                    : 'border-border bg-background/50 text-muted-foreground hover:border-primary/50'
                }`}
              >
                <UserIcon size={32} />
                <span className="font-bold">Player</span>
                <span className="text-xs text-center opacity-70 italic">Earn by playing matches</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'coach' })}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  formData.role === 'coach'
                    ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/20'
                    : 'border-border bg-background/50 text-muted-foreground hover:border-primary/50'
                }`}
              >
                <UserIcon size={32} className="rotate-12" />
                <span className="font-bold">Coach</span>
                <span className="text-xs text-center opacity-70 italic">Earn by teaching others</span>
              </button>
            </div>
            {formData.role === 'admin' && (
              <p className="mt-4 text-xs text-amber-500 font-bold text-center">Admin role is restricted for internal use.</p>
            )}
          </div>
          <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin className="text-primary"/> Contact & Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Email Address *</label>
                <div className="relative">
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className={`${inputClass} pl-11`} placeholder="player@example.com" />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Phone Number *</label>
                <div className="relative flex">
                  <div className="bg-secondary border-2 border-r-0 border-border px-4 py-3 rounded-l-xl font-bold text-foreground/80 flex items-center">+91</div>
                  <input type="text" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})} maxLength="10" className={`${inputClass} rounded-l-none pl-4`} placeholder="9876543210" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Country</label>
                <select name="country" value={formData.address.country} onChange={handleAddressChange} className={inputClass}>
                  <option value="">Select Country</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">State</label>
                <select name="state" value={formData.address.state} onChange={handleAddressChange} className={inputClass} disabled={!formData.address.country}>
                  <option value="">Select State</option>
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">City</label>
                <select name="city" value={formData.address.city} onChange={handleAddressChange} className={inputClass} disabled={!formData.address.state}>
                  <option value="">Select City</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section: Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
              <h3 className="text-xl font-bold mb-4">Languages Spoken</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {['English', 'Hindi', 'Gujarati', ...formData.languages.filter(l => !['English', 'Hindi', 'Gujarati'].includes(l))].map(lang => (
                  <button type="button" key={lang} onClick={() => toggleArrayItem('languages', lang)} className={`px-3 py-1.5 rounded-lg text-sm font-bold border-2 transition-colors ${formData.languages.includes(lang) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'}`}>
                    {lang}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Other language..." value={otherLanguage} onChange={e => setOtherLanguage(e.target.value)} className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" onKeyDown={(e) => e.key === 'Enter' && addCustomItem(e, 'languages', otherLanguage, setOtherLanguage)} />
                <button type="button" onClick={(e) => addCustomItem(e, 'languages', otherLanguage, setOtherLanguage)} className="bg-secondary px-4 rounded-lg font-bold text-sm hover:bg-primary/20 hover:text-primary transition-colors">Add</button>
              </div>
            </div>

            <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
              <h3 className="text-xl font-bold mb-4">Hobbies (Min 3)</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Badminton', 'Tennis', 'Running', 'Gym', ...formData.hobbies.filter(h => !['Badminton', 'Tennis', 'Running', 'Gym'].includes(h))].map(hobby => (
                  <button type="button" key={hobby} onClick={() => toggleArrayItem('hobbies', hobby)} className={`px-3 py-1.5 rounded-lg text-sm font-bold border-2 transition-colors ${formData.hobbies.includes(hobby) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'}`}>
                    {hobby}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Other hobby..." value={otherHobby} onChange={e => setOtherHobby(e.target.value)} className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary" onKeyDown={(e) => e.key === 'Enter' && addCustomItem(e, 'hobbies', otherHobby, setOtherHobby)} />
                <button type="button" onClick={(e) => addCustomItem(e, 'hobbies', otherHobby, setOtherHobby)} className="bg-secondary px-4 rounded-lg font-bold text-sm hover:bg-primary/20 hover:text-primary transition-colors">Add</button>
              </div>
            </div>
          </div>

          {/* Section: Security */}
          <div className="bg-background/50 p-6 rounded-2xl border border-border/50">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Lock className="text-primary"/> Security</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Password *</label>
                <input type="password" required value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className={inputClass} placeholder="••••••••" />
                
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${passwordValid.length ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordValid.length ? <Check size={14}/> : <X size={14}/>} 10+ Characters
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${passwordValid.upper ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordValid.upper ? <Check size={14}/> : <X size={14}/>} 1 Uppercase
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${passwordValid.number ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordValid.number ? <Check size={14}/> : <X size={14}/>} 1 Number
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${passwordValid.special ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {passwordValid.special ? <Check size={14}/> : <X size={14}/>} 1 Special Char
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-foreground/80 mb-2">Confirm Password *</label>
                <input type="password" required value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className={`${inputClass} ${formData.confirmPassword && formData.password !== formData.confirmPassword ? 'border-red-500 focus:border-red-500 ring-red-500/10' : ''}`} placeholder="••••••••" />
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-500 text-xs font-bold mt-2">Passwords do not match</p>
                )}
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground font-black py-5 text-lg rounded-xl hover:bg-accent transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/30 active:scale-[0.98] duration-200 disabled:opacity-70 disabled:pointer-events-none"
          >
            {loading ? 'Processing...' : (
              <>Complete Registration <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" /></>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm font-medium text-muted-foreground border-t border-border/50 pt-8">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:underline ml-1">Sign In</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;

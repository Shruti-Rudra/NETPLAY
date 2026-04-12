import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminServices from './pages/AdminServices';
import BookCourt from './pages/BookCourt';
import Courts from './pages/Courts';
import Facilities from './pages/Facilities';
import CourtDetail from './pages/CourtDetail';
import Reviews from './pages/Reviews';
import MatchMaking from './pages/MatchMaking';
import Players from './pages/Players';
import Coaches from './pages/Coaches';
import AdminPricing from './pages/AdminPricing';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
        <Navbar />
        <ToastContainer position="top-right" autoClose={3000} />
        <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/services" element={<AdminServices />} />
          <Route path="/admin/pricing" element={<AdminPricing />} />
          <Route path="/book" element={<BookCourt />} />
          <Route path="/courts" element={<Courts />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/match-making" element={<MatchMaking />} />
          <Route path="/players" element={<Players />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/courts/:id" element={<CourtDetail />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </main>
      <Footer />
    </div>
    </>
  );
}

export default App;

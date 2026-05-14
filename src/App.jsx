import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useAuth } from './lib/AuthContext';
import CustomCursor from './components/CustomCursor';
import { MessageCircle } from 'lucide-react';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Gallery from './pages/Gallery';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import Login from './pages/Login';
import Register from './pages/Register';

// Legal Pages
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Cookies from './pages/Cookies';
import Compliments from './pages/Compliments';

// Protected Pages
import ClientArea from './pages/ClientArea';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';

import { db } from './lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import Maintenance from './pages/Maintenance';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const { isAdmin, loading: authLoading } = useAuth();
  const [maintenance, setMaintenance] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'config', 'general'), (docSnap) => {
      if (docSnap.exists()) {
        setMaintenance(docSnap.data().maintenanceMode);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  // Renderização instantânea: só bloqueia se o modo de manutenção estiver mesmo ativo
  if (!loading && maintenance && !isAdmin) {
    return <Maintenance />;
  }

  return (
    <BrowserRouter>
      <div className="relative flex flex-col min-h-screen bg-dark-950 text-white font-sans selection:bg-gold-500 selection:text-white">
        <div className="noise pointer-events-none opacity-[0.03] fixed inset-0 z-50" />
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
      
      <main className="grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/precario" element={<Pricing />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contactos" element={<Contact />} />
          <Route path="/agendar" element={<Booking />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/registar" element={<Register />} />
          
          <Route path="/termos" element={<Terms />} />
          <Route path="/privacidade" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/elogios" element={<Compliments />} />

          {/* Protected Routes */}
          <Route 
            path="/area-cliente" 
            element={
              <ProtectedRoute>
                <ClientArea />
              </ProtectedRoute>
            } 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
        </Routes>
      </main>

      <Footer />
      
      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/351934179214" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  </BrowserRouter>
);
}

export default App;

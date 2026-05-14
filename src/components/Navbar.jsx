import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../lib/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { currentUser: user, isAdmin, logout } = useAuth();

  const links = [
    { name: 'Início', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Preçário', path: '/precario' },
    { name: 'Galeria', path: '/galeria' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contactos', path: '/contactos' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  if (location.pathname.startsWith('/admin')) {
    return (
      <div className="fixed top-6 left-10 z-50 pointer-events-none lg:pointer-events-auto">
        <Link to="/" className="flex items-center gap-4 group pointer-events-auto">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-full h-full object-contain drop-shadow-xl"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-white leading-none">EBENÉZER</span>
            <span className="text-[10px] tracking-[0.3em] text-gold-500 font-bold leading-none mt-1">ADMIN</span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-200 border-b ${
        scrolled 
          ? 'bg-dark-950/98 backdrop-blur-md border-white/10 py-4 shadow-xl' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between gap-10">
          {/* Logo Section - Reduced size to avoid overlap */}
          <Link to="/" className="flex items-center gap-4 shrink-0 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="Ebenezer Barbearia Logo" 
                className="w-full h-full object-contain relative z-10 drop-shadow-xl"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black tracking-tighter text-white leading-none group-hover:text-gold-400 transition-colors">EBENÉZER</span>
              <span className="text-[10px] tracking-[0.3em] text-gold-500 font-bold leading-none mt-1 opacity-90 group-hover:opacity-100">BARBEARIA</span>
            </div>
          </Link>

          {/* Desktop Menu - Balanced spacing */}
          <div className="hidden lg:flex items-center justify-between flex-1">
            <div className="flex items-center space-x-8 xl:space-x-12 ml-auto pr-10">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[13px] xl:text-[14px] uppercase tracking-[0.2em] font-black transition-all duration-150 hover:text-gold-400 relative group/link whitespace-nowrap ${
                    location.pathname === link.path ? 'text-gold-400' : 'text-gray-200'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-2 left-0 h-1 bg-gold-500 transition-all duration-150 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover/link:w-full'
                  }`} />
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-6 xl:space-x-10 border-l border-white/20 pl-10">
              {user ? (
                <div className="flex items-center gap-6">
                  <Link to="/area-cliente" className="text-[12px] uppercase tracking-widest font-black text-gray-400 hover:text-white transition-colors">
                    Conta
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="px-4 py-1.5 bg-gold-500/10 text-gold-400 rounded-full border border-gold-500/30 text-[10px] uppercase font-black hover:bg-gold-500 hover:text-dark-900 transition-all">
                      Painel
                    </Link>
                  )}
                  <button onClick={logout} className="text-gray-500 hover:text-red-500 transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-[12px] uppercase tracking-widest font-black text-gray-400 hover:text-white transition-colors">
                  Entrar
                </Link>
              )}
              
              <Link
                to="/agendar"
                className="bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 shadow-xl hover:glow-gold text-sm font-black tracking-tight px-8 py-3.5 rounded-full transform hover:scale-105 active:scale-95 transition-all duration-150"
              >
                AGENDAR
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 bg-white/5 rounded-lg border border-white/10"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    location.pathname === link.path 
                      ? 'bg-white/5 text-gold-400' 
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
                {user ? (
                  <>
                    <Link to="/area-cliente" className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">
                      A minha conta
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="block px-3 py-3 rounded-md text-base font-medium text-neon-blue hover:bg-white/5">
                        Admin
                      </Link>
                    )}
                    <button onClick={logout} className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-400 hover:bg-white/5 hover:text-red-400">
                      Sair
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">
                    Entrar
                  </Link>
                )}
                <Link
                  to="/agendar"
                  className="block w-full text-center mt-4 bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 font-bold px-5 py-3 rounded-md"
                >
                  Agendar Agora
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

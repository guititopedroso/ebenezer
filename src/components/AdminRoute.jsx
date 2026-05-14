import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Shield, Eye, EyeOff } from 'lucide-react';

export default function AdminRoute({ children }) { 
  const { isAdmin, loading } = useAuth();
  const [passInput, setPassInput] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(sessionStorage.getItem('admin_auth') === 'true');
  const [error, setError] = useState(false);

  const ADMIN_PASS = "@Ebenezer_2026";

  const handleLogin = (e) => {
    e.preventDefault();
    if (passInput === ADMIN_PASS) {
      setIsAuthorized(true);
      sessionStorage.setItem('admin_auth', 'true');
      setError(false);
    } else {
      setError(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold-500/20 border-t-gold-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Depois pede a password extra
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center p-6">
        <div className="glass-card p-10 rounded-3xl border border-white/10 w-full max-w-md text-center">
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-20 h-20 mb-4">
              <img 
                src="/logo.png" 
                alt="Ebenezer Barbearia Logo" 
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-white leading-none">EBENÉZER</span>
              <span className="text-[10px] tracking-[0.3em] text-gold-500 font-bold leading-none mt-1">BARBEARIA</span>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-white mb-2">Painel Admin</h1>
          <p className="text-gray-400 mb-8 text-sm">Introduz a password para aceder às definições.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative group">
              <input 
                type={showPass ? "text" : "password"}
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Password de Administrador"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-gold-500 outline-none transition-all pr-12"
                autoFocus
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gold-400 transition-colors"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs font-medium">Password incorreta. Tenta novamente.</p>}
            <button 
              type="submit"
              className="w-full bg-gold-500 text-dark-900 font-bold py-3 rounded-xl hover:bg-gold-400 transition-all shadow-lg hover:glow-gold"
            >
              Entrar no Painel
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Se passou a password, mas não é admin no Firebase (segurança extra opcional)
  // Por agora vou deixar passar se tiver a password correta
  /*
  if (!isAdmin) {
    return <Navigate to="/" />;
  }
  */

  return children;
}

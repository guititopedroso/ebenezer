import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowLeft, Eye, EyeOff, Chrome, Apple, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../lib/AuthContext';

const formSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "A password deve ter pelo menos 6 caracteres")
});

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState({ type: '', msg: '' });
  
  const navigate = useNavigate();
  const { login, loginWithGoogle, loginWithApple, resetPassword } = useAuth();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError("");
    try {
      await login(data.email, data.password);
      navigate('/area-cliente');
    } catch (error) {
      console.error(error);
      setAuthError("Email ou password incorretos.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      await loginWithGoogle();
      navigate('/area-cliente');
    } catch (error) {
      console.error(error);
      setAuthError("Erro ao entrar com Google.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    try {
      setIsLoading(true);
      await loginWithApple();
      navigate('/area-cliente');
    } catch (error) {
      console.error(error);
      setAuthError("Erro ao entrar com Apple.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    
    setForgotStatus({ type: 'loading', msg: 'A enviar...' });
    try {
      await resetPassword(forgotEmail);
      setForgotStatus({ type: 'success', msg: 'Email de recuperação enviado! Verifica a tua caixa de entrada.' });
      setTimeout(() => setShowForgotModal(false), 3000);
    } catch (error) {
      setForgotStatus({ type: 'error', msg: 'Erro ao enviar email. Verifica se o email está correto.' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 py-24 px-4 relative">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-gold-900/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Voltar ao início
        </Link>

        <div className="glass-card p-8 md:p-10 rounded-2xl border border-white/10 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo de volta</h1>
            <p className="text-gray-400 text-sm">Inicia sessão para gerir as tuas marcações e pontos.</p>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-500" />
                </div>
                <input 
                  {...register('email')}
                  type="email" 
                  className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="teu@email.com"
                />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-300">Password</label>
                <button 
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs text-gold-400 hover:text-gold-300 transition-colors"
                >
                  Esqueceste-te?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-500" />
                </div>
                <input 
                  {...register('password')}
                  type={showPassword ? "text" : "password"} 
                  className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-12 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gold-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold px-8 py-4 rounded-md hover:glow-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 mt-2"
            >
              {isLoading ? (
                <span className="animate-pulse">A entrar...</span>
              ) : (
                <>
                  <LogIn className="w-5 h-5" /> Entrar
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-dark-950 text-gray-500">Ou entra com</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors font-medium text-sm"
            >
              <Chrome className="w-4 h-4" /> Google
            </button>
            <button 
              onClick={handleAppleLogin}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors font-medium text-sm"
            >
              <Apple className="w-4 h-4" /> Apple
            </button>
          </div>

          <div className="mt-8 text-center text-sm text-gray-400">
            Ainda não tens conta?{' '}
            <Link to="/registar" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
              Regista-te aqui
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card p-8 rounded-2xl border border-white/10 w-full max-w-sm relative"
            >
              <button 
                onClick={() => setShowForgotModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-xl font-bold text-white mb-4 text-center">Recuperar Password</h3>
              <p className="text-sm text-gray-400 mb-6 text-center">
                Introduz o teu email e enviaremos um link para definires uma nova password.
              </p>
              
              <form onSubmit={handleResetPassword} className="space-y-4">
                <input 
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="teu@email.com"
                />
                
                {forgotStatus.msg && (
                  <p className={`text-center text-xs ${forgotStatus.type === 'error' ? 'text-red-400' : 'text-green-400'}`}>
                    {forgotStatus.msg}
                  </p>
                )}
                
                <button 
                  type="submit"
                  className="w-full bg-gold-500 text-dark-900 font-bold py-3 rounded-md hover:glow-gold transition-all"
                >
                  Enviar Link
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

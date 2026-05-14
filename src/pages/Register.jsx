import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowLeft, UserPlus, Eye, EyeOff, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../lib/AuthContext';

const formSchema = z.object({
  firstName: z.string().min(2, "Primeiro nome deve ter pelo menos 2 caracteres"),
  lastName: z.string().min(2, "Apelido deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "Contacto inválido"),
  password: z.string().min(6, "A password deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string(),
  terms: z.literal(true, {
    errorMap: () => ({ message: "Deves aceitar os termos e condições" }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As passwords não coincidem",
  path: ["confirmPassword"],
});

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data) => {
    console.log("Submitting registration...", data);
    setIsLoading(true);
    setAuthError("");
    try {
      const fullName = `${data.firstName} ${data.lastName}`;
      console.log("Calling signup...");
      await signup(data.email, data.password, fullName, data.phone);
      console.log("Signup successful, navigating...");
      navigate('/area-cliente');
    } catch (error) {
      console.error("Registration error:", error);
      if (error.code === 'auth/email-already-in-use') {
        setAuthError("Este email já está a ser utilizado por outra conta.");
      } else if (error.code === 'auth/invalid-email') {
        setAuthError("O formato do email é inválido.");
      } else if (error.code === 'auth/weak-password') {
        setAuthError("A password é demasiado fraca (mínimo 6 caracteres).");
      } else {
        setAuthError("Ocorreu um erro ao criar a conta. Tenta novamente mais tarde.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 py-24 px-4 relative">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-gold-900/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Voltar ao início
        </Link>

        <div className="glass-card p-8 md:p-10 rounded-2xl border border-white/10 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Cria a tua conta</h1>
            <p className="text-gray-400 text-sm">Regista-te para agendar e acumular pontos.</p>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Primeiro Nome</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="w-5 h-5 text-gray-500" />
                  </div>
                  <input 
                    {...register('firstName')}
                    type="text" 
                    className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                    placeholder="João"
                  />
                </div>
                {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Apelido</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="w-5 h-5 text-gray-500" />
                  </div>
                  <input 
                    {...register('lastName')}
                    type="text" 
                    className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                    placeholder="Silva"
                  />
                </div>
                {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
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
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Telemóvel</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="w-5 h-5 text-gray-500" />
                  </div>
                  <input 
                    {...register('phone')}
                    type="tel" 
                    className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="9xx xxx xxx"
                  />
                </div>
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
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

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Confirmar Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-500" />
                </div>
                <input 
                  {...register('confirmPassword')}
                  type={showPassword ? "text" : "password"} 
                  className="w-full bg-dark-800 border border-white/10 rounded-md pl-12 pr-12 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <div className="flex items-start gap-3 py-2">
              <div className="relative flex items-center h-5">
                <input
                  {...register('terms')}
                  type="checkbox"
                  id="terms"
                  className="w-5 h-5 bg-dark-800 border border-white/10 rounded text-gold-500 focus:ring-gold-500/20 focus:ring-offset-0 cursor-pointer appearance-none checked:bg-gold-500 transition-colors"
                />
                <Check className="absolute w-3.5 h-3.5 text-dark-900 pointer-events-none opacity-0 peer-checked:opacity-100 left-[3px] top-[3px]" />
                {/* CSS hack for peer-checked since we are using standard inputs */}
                <style>{`
                  #terms:checked + svg { opacity: 1; }
                `}</style>
              </div>
              <label htmlFor="terms" className="text-xs text-gray-400 cursor-pointer">
                Eu aceito os <Link to="/termos" className="text-gold-400 hover:underline">Termos e Condições</Link> e a <Link to="/privacidade" className="text-gold-400 hover:underline">Política de Privacidade</Link>.
              </label>
            </div>
            {errors.terms && <p className="text-red-400 text-xs -mt-2">{errors.terms.message}</p>}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold px-8 py-4 rounded-md hover:glow-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 mt-6"
            >
              {isLoading ? (
                <span className="animate-pulse">A registar...</span>
              ) : (
                <>
                  <UserPlus className="w-5 h-5" /> Criar Conta
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">
            Já tens conta?{' '}
            <Link to="/login" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
              Inicia Sessão
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

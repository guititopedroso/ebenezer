import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, Clock, Scissors, Settings, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';

export default function ClientArea() {
  const { userData, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const points = userData?.points || 0;
  const target = 15;
  const progress = Math.min((points / target) * 100, 100);

  const getInitials = (name) => {
    if (!name) return "??";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  useEffect(() => {
    async function fetchBookings() {
      if (!userData?.uid) return;
      
      try {
        const q = query(
          collection(db, 'bookings'),
          where('userId', '==', userData.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedBookings = [];
        querySnapshot.forEach((doc) => {
          fetchedBookings.push({ id: doc.id, ...doc.data() });
        });
        setBookings(fetchedBookings);
      } catch (error) {
        console.error("Erro ao buscar marcações:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, [userData]);

  const upcomingBooking = bookings.find(b => b.status === 'Pendente');
  const pastBookings = bookings.filter(b => b.status !== 'Pendente');

  return (
    <div className="min-h-screen pt-24 pb-12 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-64 shrink-0 space-y-4"
          >
            <div className="glass-card p-6 rounded-2xl border border-white/10 text-center">
              <div className="w-20 h-20 bg-dark-800 rounded-full mx-auto mb-4 border-2 border-gold-500 flex items-center justify-center text-2xl font-bold text-gold-400">
                {getInitials(userData?.name)}
              </div>
              <h2 className="text-white font-bold text-lg">{userData?.name || "Cliente"}</h2>
              <p className="text-gray-400 text-sm mb-6">Cliente Ebenezer</p>
              
              <div className="space-y-2">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                    activeTab === 'dashboard' ? 'bg-gold-500/10 text-gold-400 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Calendar className="w-4 h-4" /> Dashboard
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2 ${
                    activeTab === 'settings' ? 'bg-gold-500/10 text-gold-400 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4" /> Definições
                </button>
                <button onClick={logout} className="w-full text-left px-4 py-2.5 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors flex items-center gap-2 mt-4">
                  <LogOut className="w-4 h-4" /> Sair
                </button>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grow space-y-8"
          >
            {activeTab === 'dashboard' ? (
              <>
                <h1 className="text-3xl font-bold text-white">A Minha Área</h1>

                {/* Loyalty Progress */}
                <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px]" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <Award className="w-6 h-6 text-gold-400" />
                      <h3 className="text-xl font-bold text-white">Programa de Fidelização</h3>
                    </div>
                    <p className="text-gray-400 mb-6">Tens {points} pontos. Faltam {target - points} pontos para ganhares um corte grátis!</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-gold-400">{points} Pontos</span>
                        <span className="text-gray-500">{target} Pontos</span>
                      </div>
                      <div className="h-3 bg-dark-800 rounded-full overflow-hidden border border-white/5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-linear-to-r from-gold-600 to-gold-400 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next Appointment */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Próxima Marcação</h3>
                  {upcomingBooking ? (
                    <div className="glass-card p-6 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold-500" />
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 bg-dark-800 rounded-xl flex flex-col items-center justify-center border border-white/5 shrink-0">
                          <span className="text-gold-400 font-bold leading-none mb-1 text-lg">{new Date(upcomingBooking.date).getDate()}</span>
                          <span className="text-gray-500 text-xs uppercase leading-none">{new Date(upcomingBooking.date).toLocaleString('pt-PT', { month: 'short' })}</span>
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white mb-1">{upcomingBooking.serviceName}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {upcomingBooking.time}</span>
                            <span className="flex items-center gap-1.5"><Scissors className="w-4 h-4" /> {upcomingBooking.duration}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 text-sm text-gray-400 border border-white/10 rounded hover:bg-white/5 transition-colors">
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="glass-card p-6 rounded-xl border border-white/10 text-center text-gray-400">
                      Não tens marcações futuras.{' '}
                      <Link to="/agendar" className="text-gold-400 hover:text-gold-300">
                        Agendar agora.
                      </Link>
                    </div>
                  )}
                </div>

                {/* History */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Histórico</h3>
                  <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/5 border-b border-white/5 text-gray-400">
                        <tr>
                          <th className="py-3 px-4 font-medium">Data</th>
                          <th className="py-3 px-4 font-medium">Serviço</th>
                          <th className="py-3 px-4 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {pastBookings.length > 0 ? (
                          pastBookings.map(b => (
                            <tr key={b.id} className="hover:bg-white/2">
                              <td className="py-3 px-4 text-gray-300">{b.date}</td>
                              <td className="py-3 px-4 text-white">{b.serviceName}</td>
                              <td className="py-3 px-4 text-right">
                                <span className={`px-2 py-1 rounded text-xs ${b.status === 'Concluída' ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-gray-400/10'}`}>
                                  {b.status}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="py-6 px-4 text-center text-gray-500">
                              Sem histórico de marcações.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-8">
                <h1 className="text-3xl font-bold text-white">Definições da Conta</h1>
                <div className="glass-card p-8 rounded-2xl border border-white/10">
                  <div className="space-y-6 max-w-xl">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Nome Completo</label>
                      <input 
                        type="text" 
                        defaultValue={userData?.name}
                        className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <input 
                        type="email" 
                        disabled
                        value={userData?.email}
                        className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Telemóvel</label>
                      <input 
                        type="tel" 
                        defaultValue={userData?.phone}
                        className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <button className="bg-gold-500 text-dark-900 font-bold px-8 py-3 rounded-md hover:glow-gold transition-all">
                      Guardar Alterações
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

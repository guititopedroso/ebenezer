import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function Pricing() {
  const [services, setServices] = useState([
    { id: 'f-1', name: 'Corte', price: '12 €', duration: '30 min' },
    { id: 'f-2', name: 'Barba', price: '10 €', duration: '20 min' },
    { id: 'f-3', name: 'Sobrancelha', price: '5 €', duration: '15 min' },
    { id: 'f-4', name: 'Corte + Barba', price: '18 €', duration: '50 min' },
    { id: 'f-5', name: 'Corte + Barba + Sobrancelha', price: '22 €', duration: '60 min' },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to fetch from Firestore, but don't hang if it fails
    const q = query(collection(db, 'services'), orderBy('createdAt', 'asc'));
    
    // Safety timeout to hide spinner even if Firebase hangs
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        if (!snapshot.empty) {
          const fetched = [];
          snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
          setServices(fetched);
        }
        setLoading(false);
        clearTimeout(timeout);
      },
      (error) => {
        console.warn("Firestore error (using defaults):", error.message);
        setLoading(false);
        clearTimeout(timeout);
      }
    );

    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold-500/20 border-t-gold-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-dark-900 relative">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">O Nosso <span className="text-gradient">Preçário</span></h1>
          <p className="text-lg text-gray-400">
            Transparência e qualidade em cada serviço.
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hidden md:block glass-card rounded-2xl overflow-hidden border border-white/10"
        >
          <table className="w-full text-left">
            <thead className="bg-white/5 border-b border-white/10 text-gray-300">
              <tr>
                <th className="py-4 px-6 font-medium">Serviço</th>
                <th className="py-4 px-6 font-medium text-center">Duração</th>
                <th className="py-4 px-6 font-medium text-right">Preço</th>
                <th className="py-4 px-6 text-center">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {services.map((svc) => (
                <tr key={svc.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 font-medium text-white">{svc.name}</td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <div className="flex items-center justify-center gap-1.5">
                      <Clock className="w-4 h-4" /> {svc.duration}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-gold-400 text-lg">{svc.price}</td>
                  <td className="py-4 px-6 text-center">
                    <Link 
                      to="/agendar"
                      className="inline-block px-4 py-1.5 text-sm font-medium text-white bg-white/10 hover:bg-gold-500 hover:text-dark-900 rounded transition-all"
                    >
                      Agendar
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {services.map((svc, idx) => (
            <motion.div 
              key={svc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-5 rounded-xl border border-white/10 flex flex-col gap-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-white text-lg">{svc.name}</h3>
                <span className="text-gold-400 font-bold text-xl">{svc.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-sm text-gray-400">
                  <Clock className="w-4 h-4" /> {svc.duration}
                </div>
                <Link 
                  to="/agendar"
                  className="px-4 py-2 text-sm font-medium text-dark-900 bg-gold-500 rounded hover:glow-gold transition-all"
                >
                  Agendar
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-gray-500 mt-8"
        >
          Nota: Os preços podem variar em situações específicas, mediante avaliação no local.
        </motion.p>
      </div>
    </div>
  );
}

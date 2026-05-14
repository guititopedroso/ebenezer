import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scissors, Clock, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const mockServices = [
  { 
    id: 1, 
    name: "Corte de Cabelo", 
    price: "15 €", 
    duration: "30 min",
    description: "Corte clássico ou moderno à tua escolha, com finalização premium e lavagem incluída.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop"
  },
  { 
    id: 2, 
    name: "Barba Completa", 
    price: "12 €", 
    duration: "30 min",
    description: "Design de barba com toalha quente, navalha e hidratação com óleos essenciais.",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop"
  },
  { 
    id: 3, 
    name: "Cabelo + Barba", 
    price: "22 €", 
    duration: "1 hora",
    description: "O combo completo para um visual impecável. Inclui corte de cabelo e tratamento de barba.",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Services() {
  const [services, setServices] = useState(mockServices);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const q = query(collection(db, 'services'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetched = [];
        querySnapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
        if (fetched.length > 0) setServices(fetched);
      } catch (error) {
        console.error("Erro ao buscar serviços:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <div className="min-h-screen py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Nossos <span className="text-gradient">Serviços</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Combinamos técnicas tradicionais com tendências modernas para elevar o teu estilo e confiança.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc, index) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col md:flex-row group"
            >
              <div className="md:w-1/3 h-64 md:h-auto relative overflow-hidden">
                <img 
                  src={svc.img || "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop"} 
                  alt={svc.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-dark-900 via-dark-900/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <h2 className="text-xl font-bold text-white">{svc.name}</h2>
                  <span className="text-gold-400 font-bold">{svc.price}</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col grow">
                <p className="text-gray-400 text-sm mb-6 grow">{svc.description}</p>
                
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gold-400" /> {svc.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-gold-400 fill-gold-400" /> 5.0 (48 reviews)
                  </div>
                </div>

                <Link 
                  to="/agendar" 
                  className="w-full bg-white/5 text-white font-bold py-3 rounded-lg border border-white/10 hover:bg-gold-500 hover:text-dark-900 transition-all text-center flex items-center justify-center gap-2 group"
                >
                  Agendar Agora <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

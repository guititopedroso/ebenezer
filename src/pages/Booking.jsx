import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, Calendar as CalendarIcon, Clock, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, onSnapshot, orderBy } from 'firebase/firestore';

const timeSlots = [
  "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookedSlots, setBookedSlots] = useState({});
  const [services, setServices] = useState([]);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Fetch services dynamically
  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('createdAt', 'asc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const fetched = [];
      snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
      setServices(fetched);
    });
    return unsub;
  }, []);

  // Fetch booked slots when date changes
  useEffect(() => {
    if (selectedDate) {
      const fetchBookings = async () => {
        const q = query(collection(db, 'bookings'), where('date', '==', selectedDate));
        const querySnapshot = await getDocs(q);
        const slotsCount = {};
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.status !== 'Cancelado') {
            slotsCount[data.time] = (slotsCount[data.time] || 0) + 1;
          }
        });
        setBookedSlots(slotsCount);
      };
      fetchBookings();
    }
  }, [selectedDate]);

  // Mock next days
  const nextDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  }).filter(d => d.getDay() !== 0 && d.getDay() !== 1);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  const handleConfirm = async () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: currentUser.uid,
        userName: currentUser.displayName || 'Cliente',
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        price: selectedService.price,
        duration: selectedService.duration,
        date: selectedDate,
        time: selectedTime,
        notes: notes,
        status: 'Pendente',
        createdAt: serverTimestamp()
      });
      setSuccess(true);
    } catch (error) {
      console.error("Erro ao agendar:", error);
      alert("Houve um erro ao realizar a marcação.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen py-32 bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 rounded-2xl max-w-md w-full text-center relative z-10"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Marcação Confirmada!</h2>
          <p className="text-gray-400 mb-8">Receberás um email de confirmação em breve com os detalhes.</p>
          
          <div className="bg-white/5 p-4 rounded-lg text-left mb-8 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Serviço:</span>
              <span className="text-white font-medium">{selectedService?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Data:</span>
              <span className="text-white font-medium">{selectedDate}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Hora:</span>
              <span className="text-white font-medium">{selectedTime}</span>
            </div>
          </div>

          <Link to="/area-cliente" className="block w-full bg-gold-500 text-dark-900 font-bold py-3 rounded-md hover:bg-gold-400 transition-colors">
            Ir para a Minha Conta
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-dark-900 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Agendar <span className="text-gradient">Marcação</span></h1>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step >= s ? 'bg-gold-500 text-dark-900' : 'bg-white/10 text-gray-400'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-gold-500' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-2xl p-6 md:p-8 border border-white/10 min-h-[400px]"
        >
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-gold-400" /> Escolhe o Serviço
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map(svc => (
                    <button
                      key={svc.id}
                      onClick={() => setSelectedService(svc)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedService?.id === svc.id 
                          ? 'bg-gold-500/10 border-gold-500' 
                          : 'bg-white/5 border-white/10 hover:border-gold-500/50'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-bold text-white">{svc.name}</div>
                        <div className="text-gold-400 font-bold">{svc.price}</div>
                      </div>
                      <div className="text-sm text-gray-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {svc.duration}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={handleNext}
                    disabled={!selectedService}
                    className="bg-gold-500 text-dark-900 font-bold px-6 py-2.5 rounded hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    Seguinte <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-gold-400" /> Escolhe a Data e Hora
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">Dias Disponíveis</label>
                  <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
                    {nextDays.map((d, i) => {
                      const dateStr = d.toLocaleDateString('pt-PT', { weekday: 'short', day: '2-digit', month: 'short' });
                      const fullDate = d.toISOString().split('T')[0];
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(fullDate)}
                          className={`min-w-[100px] p-3 rounded-lg border text-center transition-all ${
                            selectedDate === fullDate 
                              ? 'bg-gold-500 text-dark-900 border-gold-500' 
                              : 'bg-white/5 border-white/10 hover:border-gold-500/50 text-white'
                          }`}
                        >
                          <div className="text-xs uppercase font-medium mb-1 opacity-80">{d.toLocaleDateString('pt-PT', { weekday: 'short' })}</div>
                          <div className="text-lg font-bold">{d.getDate()}</div>
                          <div className="text-xs">{d.toLocaleDateString('pt-PT', { month: 'short' })}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-3">Horários</label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                      {timeSlots.map(time => {
                        const isFull = bookedSlots[time] >= 2;
                        return (
                          <button
                            key={time}
                            disabled={isFull}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 rounded border text-sm font-medium transition-all ${
                              selectedTime === time
                                ? 'bg-gold-500 text-dark-900 border-gold-500' 
                                : isFull 
                                  ? 'bg-red-500/10 border-red-500/20 text-red-500/50 cursor-not-allowed line-through'
                                  : 'bg-white/5 border-white/10 hover:border-gold-500/50 text-white'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex justify-between">
                  <button 
                    onClick={handlePrev}
                    className="px-6 py-2.5 rounded text-white border border-white/10 hover:bg-white/5 flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" /> Voltar
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!selectedDate || !selectedTime}
                    className="bg-gold-500 text-dark-900 font-bold px-6 py-2.5 rounded hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    Seguinte <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold text-white mb-6">Confirmar Detalhes</h3>
                
                <div className="bg-dark-800 rounded-xl p-6 border border-white/5 mb-8">
                  <h4 className="font-bold text-gold-400 border-b border-white/5 pb-3 mb-4">Resumo da Marcação</h4>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Serviço:</span>
                      <span className="text-white font-medium">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Preço:</span>
                      <span className="text-white font-medium">{selectedService?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duração:</span>
                      <span className="text-white font-medium">{selectedService?.duration}</span>
                    </div>
                    <div className="flex justify-between border-t border-white/5 pt-4">
                      <span className="text-gray-400">Data e Hora:</span>
                      <span className="text-gold-400 font-bold">{selectedDate} às {selectedTime}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-400 mb-2">Observações (Opcional)</label>
                  <textarea 
                    rows="3" 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 resize-none"
                    placeholder="Algum detalhe extra?"
                  />
                </div>

                <div className="flex justify-between">
                  <button 
                    onClick={handlePrev}
                    className="px-6 py-2.5 rounded text-white border border-white/10 hover:bg-white/5 flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" /> Voltar
                  </button>
                  <button 
                    onClick={handleConfirm}
                    disabled={isSubmitting}
                    className="bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 font-bold px-8 py-2.5 rounded hover:glow-gold transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? "A confirmar..." : "Confirmar Marcação"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

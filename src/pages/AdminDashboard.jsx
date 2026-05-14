import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Users, Scissors, Image as ImageIcon,
  Settings, Plus, Trash2, Check, Edit, ChevronLeft, ChevronRight
} from 'lucide-react';
import { db, auth } from '../lib/firebase';
import { signInAnonymously } from 'firebase/auth';
import {
  collection, query, orderBy, getDocs, doc, where,
  updateDoc, deleteDoc, addDoc, onSnapshot, setDoc
} from 'firebase/firestore';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookings, setBookings] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [gallery, setGallery] = useState([]);
  const [services, setServices] = useState([
    { id: 'f-1', name: 'Corte', price: '12 €', duration: '30 min' },
    { id: 'f-2', name: 'Barba', price: '10 €', duration: '20 min' },
    { id: 'f-3', name: 'Sobrancelha', price: '5 €', duration: '15 min' },
    { id: 'f-4', name: 'Corte + Barba', price: '18 €', duration: '50 min' },
    { id: 'f-5', name: 'Corte + Barba + Sobrancelha', price: '22 €', duration: '60 min' },
  ]);
  const [settings, setSettings] = useState({ maintenanceMode: false });

  // Modal State
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [newBooking, setNewBooking] = useState({ name: '', phone: '', serviceId: '', date: new Date().toISOString().split('T')[0], time: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = ["10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"];
  const menu = [
    { id: 'dashboard', icon: Calendar, label: 'Marcações' },
    { id: 'clients', icon: Users, label: 'Clientes' },
    { id: 'services', icon: Scissors, label: 'Serviços' },
    { id: 'gallery', icon: ImageIcon, label: 'Galeria' },
    { id: 'settings', icon: Settings, label: 'Configurações' },
  ];

  useEffect(() => {
    // Silent login to bypass permission issues
    if (!auth.currentUser) {
      signInAnonymously(auth).catch(e => console.error("Login Error:", e));
    }

    const unsubBookings = onSnapshot(query(collection(db, 'bookings'), orderBy('date', 'desc')), (snapshot) => {
      const fetched = [];
      snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
      setBookings(fetched);
      setLoading(false);
    });

    const unsubUsers = onSnapshot(query(collection(db, 'users'), orderBy('name', 'asc')), (snapshot) => {
      const fetched = [];
      snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
      setClients(fetched);
    });

    const unsubServices = onSnapshot(collection(db, 'services'), (snapshot) => {
      if (!snapshot.empty) {
        const fetched = [];
        snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
        setServices(fetched);
      }
    });

    const unsubGallery = onSnapshot(collection(db, 'gallery'), (snapshot) => {
      const fetched = [];
      snapshot.forEach(doc => fetched.push({ id: doc.id, ...doc.data() }));
      setGallery(fetched);
    });

    const unsubSettings = onSnapshot(doc(db, 'config', 'general'), (docSnap) => {
      if (docSnap.exists()) setSettings(docSnap.data());
    });

    return () => {
      unsubBookings(); unsubUsers(); unsubServices(); unsubGallery(); unsubSettings();
    };
  }, []);

  const handleManualBooking = async () => {
    if (isSubmitting) return;

    // Validation
    if (!newBooking.name || !newBooking.phone || !newBooking.serviceId || !newBooking.date || !newBooking.time) {
      alert("Faltam campos por preencher!");
      return;
    }

    const svc = services.find(s => s.id === newBooking.serviceId);
    if (!svc) { alert("Serviço inválido!"); return; }

    setIsSubmitting(true);

    try {
      // 1. Find or create user
      let userId = null;
      const uSnap = await getDocs(query(collection(db, 'users'), where('phone', '==', newBooking.phone)));
      if (!uSnap.empty) {
        userId = uSnap.docs[0].id;
      } else {
        const newU = await addDoc(collection(db, 'users'), {
          name: newBooking.name, phone: newBooking.phone, points: 0, role: 'client', manual: true, createdAt: new Date().toISOString()
        });
        userId = newU.id;
      }

      // 2. Create booking
      await addDoc(collection(db, 'bookings'), {
        userId, clientName: newBooking.name, clientPhone: newBooking.phone,
        serviceName: svc.name, serviceId: svc.id, price: svc.price, duration: svc.duration,
        date: newBooking.date, time: newBooking.time, status: 'Confirmado', createdAt: new Date().toISOString(), manual: true
      });

      alert("Marcação Gravada!");
      setShowBookingModal(false);
      setNewBooking({ name: '', phone: '', serviceId: '', date: new Date().toISOString().split('T')[0], time: '' });
    } catch (e) {
      console.error(e);
      alert("Erro ao gravar: " + e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id, status) => { try { await updateDoc(doc(db, 'bookings', id), { status }); } catch (e) { console.error(e); } };
  const handleDeleteDoc = async (coll, id) => { if (window.confirm("Eliminar permanentemente?")) { try { await deleteDoc(doc(db, coll, id)); } catch (e) { alert(e.message); } } };
  const toggleMaintenance = async () => { try { await setDoc(doc(db, 'config', 'general'), { maintenanceMode: !settings.maintenanceMode }, { merge: true }); } catch (e) { console.error(e); } };

  return (
    <div className="min-h-screen pt-20 bg-dark-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-dark-800 border-r border-white/5 shrink-0 hidden lg:block h-[calc(100vh-80px)] sticky top-20 p-6">
        <h2 className="text-gold-400 font-bold uppercase tracking-widest text-sm mb-6">Painel Admin</h2>
        <nav className="space-y-1">
          {menu.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${activeTab === item.id ? 'bg-gold-500/10 text-gold-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <item.icon className="w-4 h-4" /> {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 p-4 lg:p-8">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto pb-20">

          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white tracking-tight">Marcações</h1>
                <button onClick={() => setShowBookingModal(true)} className="bg-gold-500 text-dark-900 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20">
                  <Plus className="w-4 h-4" /> Nova Marcação
                </button>
              </div>

              <div className="bg-dark-800 border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-dark-700/50 text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                    <tr><th className="py-4 px-6">Data / Hora</th><th className="py-4 px-6">Cliente</th><th className="py-4 px-6">Serviço</th><th className="py-4 px-6">Status</th><th className="py-4 px-6 text-right">Ações</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings.map((row) => (
                      <tr key={row.id} className="hover:bg-white/[0.02] group">
                        <td className="py-4 px-6"><div className="text-white font-bold">{row.date}</div><div className="text-gray-500 text-xs">{row.time}</div></td>
                        <td className="py-4 px-6"><div className="font-medium text-white">{row.clientName || row.userName}</div><div className="text-[10px] text-gray-500">{row.clientPhone}</div></td>
                        <td className="py-4 px-6 text-gray-400">{row.serviceName}</td>
                        <td className="py-4 px-6"><span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${row.status === 'Confirmado' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{row.status}</span></td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {row.status === 'Pendente' && <button onClick={() => handleUpdateStatus(row.id, 'Confirmado')} className="p-2 bg-green-500/10 text-green-400 rounded-lg"><Check className="w-4 h-4" /></button>}
                            <button onClick={() => handleDeleteDoc('bookings', row.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'clients' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-white">Clientes</h1>
              <div className="bg-dark-800 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-dark-700/50 text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                    <tr><th className="py-5 px-6">Nome</th><th className="py-5 px-6">Telemóvel</th><th className="py-5 px-6">Pontos</th><th className="py-5 px-6 text-right">Ações</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {clients.map((c) => (
                      <tr key={c.id} className="hover:bg-white/[0.01]">
                        <td className="py-5 px-6 text-white font-bold">{c.name}</td>
                        <td className="py-5 px-6 text-gray-400">{c.phone}</td>
                        <td className="py-5 px-6"><span className="bg-gold-500/10 text-gold-400 px-3 py-1.5 rounded-full text-xs font-black">{c.points || 0} PTS</span></td>
                        <td className="py-5 px-6 text-right"><button className="text-gold-500 font-black text-[10px] uppercase tracking-widest">Ver Histórico</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white">Serviços</h1>
                <div className="flex gap-3">
                  <button onClick={async () => {
                    if (window.confirm("Repor padrões?")) {
                      try {
                        for (const s of services) { if (!s.id.startsWith('f-')) await deleteDoc(doc(db, 'services', s.id)); }
                        const defaults = [{ name: 'Corte', price: '12 €', duration: '30 min' }, { name: 'Barba', price: '10 €', duration: '20 min' }, { name: 'Sobrancelha', price: '5 €', duration: '15 min' }, { name: 'Corte + Barba', price: '18 €', duration: '50 min' }, { name: 'Corte + Barba + Sobrancelha', price: '22 €', duration: '60 min' }];
                        for (const ds of defaults) { await addDoc(collection(db, 'services'), { ...ds, createdAt: new Date().toISOString() }); }
                        alert("Serviços repostos!");
                      } catch (err) { alert(err.message); }
                    }
                  }} className="bg-white/5 text-gray-400 px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest border border-white/5">Repor Padrões</button>
                  <button onClick={async () => {
                    const n = window.prompt("Nome:"); const p = window.prompt("Preço:"); const d = window.prompt("Duração:");
                    if (n && p && d) { try { await addDoc(collection(db, 'services'), { name: n, price: p, duration: d, createdAt: new Date().toISOString() }); alert("Adicionado!"); } catch (err) { alert(err.message); } }
                  }} className="bg-gold-500 text-dark-900 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg"><Plus className="w-4 h-4" /> Novo Serviço</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((svc) => (
                  <div key={svc.id} className="bg-dark-800 p-6 rounded-2xl border border-white/5 relative group hover:border-gold-500/30 transition-all shadow-xl">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-400"><Scissors className="w-6 h-6" /></div>
                      {!svc.id.startsWith('f-') && (
                        <div className="flex gap-2">
                          <button onClick={async () => {
                            const n = window.prompt("Nome:", svc.name); const p = window.prompt("Preço:", svc.price); const d = window.prompt("Duração:", svc.duration);
                            if (n && p && d) { try { await updateDoc(doc(db, 'services', svc.id), { name: n, price: p, duration: d }); alert("Editado!"); } catch (err) { alert(err.message); } }
                          }} className="p-2 bg-white/10 text-gray-400 rounded-lg hover:text-white"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => handleDeleteDoc('services', svc.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{svc.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="text-gold-400 font-black text-2xl">{svc.price}</span>
                      <span className="font-bold">{svc.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white">Galeria</h1>
                <button onClick={async () => {
                  const url = window.prompt("URL:"); const cat = window.prompt("Categoria:"); const cap = window.prompt("Legenda:");
                  if (url && cat && cap) { try { await addDoc(collection(db, 'gallery'), { url, category: cat, caption: cap, createdAt: new Date().toISOString() }); } catch (err) { alert(err.message); } }
                }} className="bg-gold-500 text-dark-900 px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg"><Plus className="w-4 h-4" /> Adicionar Foto</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.map((img) => (
                  <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden group shadow-2xl">
                    <img src={img.url} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Galeria" />
                    <div className="absolute inset-0 bg-dark-950/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all p-4">
                      <button onClick={() => handleDeleteDoc('gallery', img.id)} className="p-3 bg-red-500 text-white rounded-full shadow-lg"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-white">Configurações</h1>
              <div className="bg-dark-800 p-8 rounded-3xl border border-white/10 max-w-2xl shadow-2xl">
                <div className="flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${settings.maintenanceMode ? 'bg-red-500 shadow-lg shadow-red-500/20' : 'bg-green-500/10 text-green-500'}`}><Settings className="w-7 h-7" /></div>
                    <div><h3 className="text-white font-bold text-lg mb-1">Modo de Manutenção</h3><p className="text-xs text-gray-500">Bloqueia acesso público ao site.</p></div>
                  </div>
                  <button onClick={toggleMaintenance} className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${settings.maintenanceMode ? 'bg-red-600' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                    {settings.maintenanceMode ? 'Desativar' : 'Ativar'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Modal Marcação */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBookingModal(false)} className="absolute inset-0 bg-dark-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-dark-800 w-full max-w-2xl rounded-[2.5rem] border border-white/10 p-10 relative z-10 shadow-2xl overflow-hidden">
              <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-4"><Plus className="text-gold-400 w-8 h-8" /> Nova Marcação</h2>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Cliente</label>
                      <input type="text" value={newBooking.name} onChange={e => setNewBooking({ ...newBooking, name: e.target.value })} className="w-full bg-dark-950 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-gold-500 font-bold" placeholder="Nome" />
                      <input type="tel" value={newBooking.phone} onChange={e => setNewBooking({ ...newBooking, phone: e.target.value })} className="w-full bg-dark-950 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-gold-500 font-bold" placeholder="Telemóvel" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Serviço</label>
                      <select value={newBooking.serviceId} onChange={e => setNewBooking({ ...newBooking, serviceId: e.target.value })} className="w-full bg-dark-950 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-gold-500 font-bold appearance-none cursor-pointer" style={{ colorScheme: 'dark' }}>
                        <option value="" className="bg-dark-900 text-white">Selecionar serviço...</option>
                        {services.map(s => <option key={s.id} value={s.id} className="bg-dark-900 text-white">{s.name} - {s.price}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Horário</label>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map(t => {
                          const isSelected = newBooking.time === t;
                          const existingCount = bookings.filter(b => b.date === newBooking.date && b.time === t && b.status !== 'Cancelado').length;
                          const isFull = existingCount >= 2;
                          return <button key={t} type="button" disabled={isFull && !isSelected} onClick={() => setNewBooking({ ...newBooking, time: t })} className={`py-3 rounded-xl text-[10px] font-black border transition-all ${isSelected ? 'bg-gold-500 border-gold-500 text-dark-900 shadow-[0_0_20px_rgba(212,175,55,0.4)]' : isFull ? 'bg-red-500/10 border-red-500/20 text-red-500/50 cursor-not-allowed' : 'bg-dark-950 border-white/5 text-gray-400 hover:border-gold-500/50'}`}>{t}{isFull && <div className="text-[7px] opacity-60">LOTADO</div>}</button>;
                        })}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Data</label>
                    <div className="bg-dark-950 border border-white/10 rounded-3xl p-6">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-white font-black uppercase text-xs">{new Date(newBooking.date).toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' })}</span>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => { const d = new Date(newBooking.date); d.setMonth(d.getMonth() - 1); setNewBooking({ ...newBooking, date: d.toISOString().split('T')[0], time: '' }); }} className="p-2 hover:bg-white/5 rounded-full text-gray-400"><ChevronLeft className="w-5 h-5" /></button>
                          <button type="button" onClick={() => { const d = new Date(newBooking.date); d.setMonth(d.getMonth() + 1); setNewBooking({ ...newBooking, date: d.toISOString().split('T')[0], time: '' }); }} className="p-2 hover:bg-white/5 rounded-full text-gray-400"><ChevronRight className="w-5 h-5" /></button>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-500 font-black mb-4">{['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <div key={d} className="py-1">{d}</div>)}</div>
                      <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: new Date(new Date(newBooking.date).getFullYear(), new Date(newBooking.date).getMonth(), 1).getDay() }).map((_, i) => <div key={i} />)}
                        {Array.from({ length: new Date(new Date(newBooking.date).getFullYear(), new Date(newBooking.date).getMonth() + 1, 0).getDate() }).map((_, i) => {
                          const day = i + 1; const dateObj = new Date(new Date(newBooking.date).getFullYear(), new Date(newBooking.date).getMonth(), day); const dateStr = dateObj.toISOString().split('T')[0]; const dayOfWeek = dateObj.getDay();
                          const isSelected = newBooking.date === dateStr; const isToday = new Date().toISOString().split('T')[0] === dateStr; const isClosed = dayOfWeek === 0 || dayOfWeek === 1;
                          return <button key={day} type="button" disabled={isClosed} onClick={() => setNewBooking({ ...newBooking, date: dateStr, time: '' })} className={`aspect-square rounded-xl flex items-center justify-center text-xs font-black transition-all ${isSelected ? 'bg-gold-500 text-dark-900 shadow-lg' : isClosed ? 'bg-red-500/5 text-red-500/20 cursor-not-allowed line-through' : isToday ? 'text-gold-400 ring-2 ring-gold-500/20' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>{day}</button>;
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setShowBookingModal(false)} className="flex-1 px-6 py-4 rounded-2xl border border-white/10 text-white font-black text-xs uppercase hover:bg-white/5">Cancelar</button>
                  <button type="button" onClick={handleManualBooking} disabled={isSubmitting} className="flex-[2] bg-gold-500 text-dark-900 font-black px-6 py-4 rounded-2xl hover:bg-gold-400 disabled:opacity-50 uppercase tracking-widest text-xs shadow-lg transition-all">
                    {isSubmitting ? "A gravar..." : "Confirmar Marcação"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

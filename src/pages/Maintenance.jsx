import { motion } from 'framer-motion';
import { Settings, Instagram, MessageCircle, MapPin } from 'lucide-react';

export default function Maintenance() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent)] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 rounded-3xl border border-white/10 max-w-lg relative z-10"
      >
        <div className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold-500/20">
          <Settings className="w-10 h-10 text-gold-400 animate-spin-slow" />
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4 uppercase tracking-tighter">Site em Manutenção</h1>
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
          Estamos a afinar as tesouras e a preparar novidades para ti. <br />
          Voltamos em breve com um serviço ainda melhor!
        </p>
        
        <div className="flex flex-col gap-6">
          <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Entretanto, segue-nos:</p>
          <div className="flex justify-center gap-4">
            <a href="https://www.instagram.com/ebenezerbarbearia.pt/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold-500 hover:text-dark-900 transition-all border border-white/10">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://wa.me/351934179214" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all border border-white/10">
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
          
          <div className="pt-6 border-t border-white/5 mt-4">
            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Setúbal, Portugal</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

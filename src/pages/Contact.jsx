import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Send, Map } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "Contacto inválido").optional(),
  subject: z.string().min(2, "Assunto obrigatório"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres")
});

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    console.log(data);
    setIsSubmitting(false);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Fale <span className="text-gradient">Connosco</span></h1>
          <p className="text-lg text-gray-400">
            Estamos aqui para esclarecer as tuas dúvidas. Preenche o formulário ou usa os nossos contactos diretos.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info Blocks */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6 rounded-xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-gold-400">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Morada</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Centro Comercial do Liceu,<br />
                  Av. Dr. António Rodrigues Manito 53A Loja 5,<br />
                  2900-058 Setúbal
                </p>
                <a href="https://www.google.com/maps/search/?api=1&query=Ebenézer+Barbearia+Setúbal+Centro+Comercial+do+Liceu" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 font-medium">
                  <Map className="w-4 h-4" /> Ver no mapa
                </a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20">
                  <Phone className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Telefone</h4>
                  <p className="text-gray-400 text-sm">265 118 216 (Fixo)</p>
                  <p className="text-gray-400 text-sm mb-4">934 179 214 (Telemóvel)</p>
                  <div className="flex gap-3">
                    <a href="tel:934179214" className="inline-flex px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-sm text-white transition-colors">
                      Ligar
                    </a>
                    <a href="https://wa.me/351934179214" target="_blank" rel="noreferrer" className="inline-flex px-4 py-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 border border-[#25D366]/20 rounded text-sm transition-colors font-medium">
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-gold-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Horário</h3>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li className="flex justify-between gap-4"><span>Terça a Sexta</span> <span className="text-white">10h00 - 19h00</span></li>
                  <li className="flex justify-between gap-4"><span>Sábado</span> <span className="text-white">09h00 - 17h00</span></li>
                  <li className="flex justify-between gap-4"><span>Dom e Seg</span> <span className="text-gray-500">Fechado</span></li>
                </ul>
              </div>
            </div>
            
            {/* Instagram CTA */}
            <a href="https://www.instagram.com/ebenezerbarbearia.pt/" target="_blank" rel="noreferrer" className="block glass-card p-6 rounded-xl border border-white/10 text-center hover:bg-white/5 transition-colors group">
              <Instagram className="w-8 h-8 mx-auto mb-3 text-gray-400 group-hover:text-[#E1306C] transition-colors" />
              <div className="font-medium text-white">Segue-nos no Instagram</div>
              <div className="text-sm text-gray-400 mt-1">@ebenezerbarbearia.pt</div>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8 md:p-10 rounded-2xl border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6">Enviar Mensagem</h2>
              
              {success ? (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Mensagem enviada com sucesso!</h3>
                  <p>Agradecemos o seu contacto. Responderemos o mais breve possível.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Nome</label>
                      <input 
                        {...register('name')}
                        type="text" 
                        className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                        placeholder="O teu nome"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Telemóvel (Opcional)</label>
                      <input 
                        {...register('phone')}
                        type="tel" 
                        className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                        placeholder="9xx xxx xxx"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input 
                      {...register('email')}
                      type="email" 
                      className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                      placeholder="teu@email.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Assunto</label>
                    <input 
                      {...register('subject')}
                      type="text" 
                      className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                      placeholder="Sobre o que queres falar?"
                    />
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Mensagem</label>
                    <textarea 
                      {...register('message')}
                      rows="5"
                      className="w-full bg-dark-800 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors resize-none"
                      placeholder="A tua mensagem aqui..."
                    ></textarea>
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 font-bold px-8 py-4 rounded-md hover:glow-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">A enviar...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" /> Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

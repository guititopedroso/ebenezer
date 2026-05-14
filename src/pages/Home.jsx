import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, MapPin, Calendar, Award, Scissors, CheckCircle, ArrowRight, Instagram } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold-500/10 blur-[120px] rounded-full floating" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold-600/5 blur-[120px] rounded-full floating" style={{ animationDelay: '-3s' }} />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-48 pb-20 overflow-hidden bg-dark-950">
        {/* Cinematic Background - Static for performance */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed scale-100"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop")' }}
        >
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-10"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40">
                <img 
                  src="/logo.png" 
                  alt="Ebenezer Premium Logo" 
                  className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
                />
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-6xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-8 leading-[0.85] text-white"
            >
              BARBEARIA <br />
              <span className="text-gradient">EBENÉZER</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-gray-100 mb-6"
            >
              Estilo, precisão e confiança em cada corte.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed"
            >
              Em Setúbal, cuidamos da tua imagem com profissionalismo, detalhe e um serviço pensado para cada cliente.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 mb-12"
            >
              <Link to="/agendar" className="bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 font-black px-10 py-4 rounded-full text-center hover:scale-105 transition-all flex items-center justify-center gap-3 text-lg shadow-xl">
                <Calendar className="w-6 h-6" />
                AGENDAR AGORA
              </Link>
              <Link to="/galeria" className="bg-white/5 backdrop-blur-md text-white font-black px-10 py-4 rounded-full text-center hover:bg-white/10 transition-all border border-white/20 text-lg">
                VER GALERIA
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
            >
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-gold-400" /> 
                <span className="text-sm font-bold uppercase tracking-widest">Setúbal</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Award className="w-5 h-5 text-gold-400" />
                <span className="text-sm font-bold uppercase tracking-widest">Premium Service</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="py-20 relative z-10 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Scissors,
                title: "Cortes modernos e clássicos",
                desc: "Do visual clássico ao estilo mais atual, adaptamos cada corte ao cliente."
              },
              {
                icon: Star,
                title: "Barba com detalhe",
                desc: "Definição, alinhamento e acabamento cuidado para uma barba sempre impecável."
              },
              {
                icon: Calendar,
                title: "Agendamento online",
                desc: "Escolhe o serviço, o dia e a hora sem complicações."
              },
              {
                icon: Award,
                title: "Programa de fidelização",
                desc: "A cada corte ganhas 1 ponto. Aos 15 pontos, recebes 1 corte grátis."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: idx * 0.1 } }
                }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="glass-card p-8 rounded-2xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:border-gold-500/50 group-hover:text-gold-400">
                  <item.icon className="w-7 h-7 text-gray-300 group-hover:text-gold-400 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Porque Escolher */}
      <section className="py-24 bg-dark-950 relative border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Porque escolher a <span className="text-gradient">Ebenezer?</span></h2>
              <p className="text-gray-400 mb-8 text-lg">Um espaço desenhado para o homem moderno que não abdica de um serviço premium e personalizado.</p>
              
              <div className="space-y-6">
                {[
                  "Atendimento profissional e personalizado",
                  "Localização central em Setúbal",
                  "Ambiente cuidado e acolhedor",
                  "Marcação online simples e rápida",
                  "Programa de pontos para clientes fiéis",
                  "Área de cliente para gerir marcações"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                      <CheckCircle className="w-5 h-5 text-gold-500 shrink-0" />
                    </div>
                    <span className="text-gray-300 text-lg group-hover:text-white transition-colors">{text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square md:aspect-4/3 rounded-2xl overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
                  alt="Interior da Barbearia" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-linear-to-t from-dark-900 via-transparent to-transparent opacity-80" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl border border-white/10 max-w-[200px]">
                <div className="text-4xl font-bold text-gold-400 mb-1">15+</div>
                <div className="text-sm text-gray-300">Anos de experiência na arte do corte.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços em Destaque */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Serviços em <span className="text-gradient">Destaque</span></h2>
            <p className="text-gray-400 text-lg">Os serviços mais procurados pelos nossos clientes.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Corte de Cabelo", time: "30 min", price: "15 €", img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop" },
              { name: "Barba", time: "30 min", price: "12 €", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" },
              { name: "Cabelo + Barba", time: "1 hora", price: "22 €", img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop" },
              { name: "Sobrancelha", time: "15 min", price: "7 €", img: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?q=80&w=2070&auto=format&fit=crop" },
            ].map((svc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden glass border border-white/5 hover:border-gold-500/30 transition-all duration-500"
              >
                <div className="h-56 relative overflow-hidden">
                  <img src={svc.img} alt={svc.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-linear-to-t from-dark-950 via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-6 relative">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">{svc.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{svc.time}</p>
                    </div>
                    <div className="text-gold-400 font-black text-2xl">{svc.price}</div>
                  </div>
                  <Link 
                    to="/agendar" 
                    className="block w-full py-3 rounded-lg bg-white/5 border border-white/10 text-center text-sm font-bold text-white hover:bg-gold-500 hover:text-dark-900 hover:border-gold-500 transition-all duration-300"
                  >
                    Agendar
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/precario" className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-medium group">
              Ver todos os serviços <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-gold-900/10 via-dark-950 to-dark-950" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl border border-white/10"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para renovar o teu visual?</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Marca o teu horário online e garante o teu lugar na Barbearia Ebenezer.
            </p>
            <Link to="/agendar" className="inline-block bg-linear-to-r from-gold-600 to-gold-400 text-dark-900 font-bold px-10 py-4 rounded-md text-lg hover:glow-gold transition-all duration-300 transform hover:-translate-y-1">
              Agendar Agora
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

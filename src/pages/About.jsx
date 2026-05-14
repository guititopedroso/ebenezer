import { motion } from 'framer-motion';
import { Target, Shield, Briefcase, Sparkles, Users, Star, Award, Calendar } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-20 bg-dark-900 overflow-hidden">
      {/* Hero About */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Barbearia Ebenezer Interior" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-b from-dark-900 via-dark-900/90 to-dark-900" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Muito mais que um <span className="text-gradient">corte de cabelo.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              A Barbearia Ebenezer nasceu com o objetivo de oferecer mais do que um simples corte. Aqui, cada cliente é recebido com atenção, profissionalismo e dedicação, num espaço pensado para cuidar da imagem masculina com rigor e estilo.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              Localizada em Setúbal, no Centro Comercial do Liceu, a Ebenezer combina técnica, detalhe e proximidade, oferecendo serviços adaptados a cada pessoa. O nosso compromisso é simples: garantir que cada cliente sai satisfeito, confiante e com vontade de voltar.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 relative border-t border-white/5 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Os Nossos <span className="text-gradient">Valores</span></h2>
            <p className="text-gray-400">Os pilares que sustentam a nossa forma de trabalhar.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Target, name: "Precisão" },
              { icon: Shield, name: "Confiança" },
              { icon: Briefcase, name: "Profissionalismo" },
              { icon: Sparkles, name: "Estilo" },
              { icon: Users, name: "Proximidade" }
            ].map((valor, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 rounded-xl text-center hover:-translate-y-1 transition-transform group"
              >
                <valor.icon className="w-10 h-10 mx-auto mb-4 text-gray-400 group-hover:text-gold-400 transition-colors" />
                <h3 className="font-semibold text-white">{valor.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "4.9", text: "Estrelas no Google", icon: Star },
              { num: "1000+", text: "Clientes Satisfeitos", icon: Users },
              { num: "100%", text: "Agendamento Online", icon: Calendar },
              { num: "15", text: "Cortes para 1 Oferta", icon: Award }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <stat.icon className="w-8 h-8 text-gold-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.num}</div>
                <div className="text-gray-400">{stat.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

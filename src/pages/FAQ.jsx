import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    q: "É necessário marcar com antecedência?",
    a: "Sim. Recomendamos o agendamento online para garantir o horário pretendido."
  },
  {
    q: "Posso ir sem marcação?",
    a: "Sim, pode tentar, mas o atendimento sem marcação depende da disponibilidade no momento."
  },
  {
    q: "Como funciona o programa de pontos?",
    a: "Cada corte realizado acumula 1 ponto na conta do cliente. Ao atingir 15 pontos, o cliente recebe 1 corte de cabelo gratuito."
  },
  {
    q: "O corte grátis aplica-se a todos os serviços?",
    a: "O corte grátis aplica-se ao serviço de corte de cabelo. Outros serviços podem não estar incluídos."
  },
  {
    q: "Posso alterar ou cancelar a minha marcação?",
    a: "Sim. O cliente deve conseguir alterar ou cancelar a marcação através da sua área de cliente, desde que seja feito com antecedência."
  },
  {
    q: "Posso criar conta com Google?",
    a: "Sim. O sistema permite criar conta com email e também estará disponível o login com Google."
  },
  {
    q: "Onde fica a Barbearia Ebenezer?",
    a: "Fica no Centro Comercial do Liceu, na Av. Dr. António Rodrigues Manito 53A Loja 5, em Setúbal."
  },
  {
    q: "Qual é o horário?",
    a: "Terça a sexta das 10h00 às 19h00 e sábado das 9h00 às 17h00. Domingo e segunda-feira está fechada."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen py-24 bg-dark-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Perguntas <span className="text-gradient">Frequentes</span></h1>
          <p className="text-lg text-gray-400">
            Encontra as respostas para as dúvidas mais comuns sobre o nosso espaço e serviços.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-medium text-white pr-8">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gold-400 transition-transform duration-300 shrink-0 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center glass p-8 rounded-xl"
        >
          <h3 className="text-xl font-bold text-white mb-2">Ainda tens dúvidas?</h3>
          <p className="text-gray-400 mb-6">Estamos aqui para ajudar. Entra em contacto connosco.</p>
          <Link to="/contactos" className="inline-block px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-md transition-colors">
            Falar connosco
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

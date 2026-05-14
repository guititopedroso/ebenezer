import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Clock, Scissors, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 border-t border-white/5 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <img 
                  src="/logo.png" 
                  alt="Ebenezer Barbearia Logo" 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white leading-none">EBENÉZER</span>
                <span className="text-[10px] tracking-[0.3em] text-gold-400 font-bold leading-none mt-1">BARBEARIA</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Estilo, precisão e confiança em cada corte. O teu espaço de eleição para cuidado masculino em Setúbal.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://www.instagram.com/ebenezerbarbearia.pt/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gold-500 hover:glow-gold transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/351934179214" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#25D366] hover:bg-white/10 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Barbearia+Ebenezer+Setubal" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#4285F4] hover:bg-white/10 transition-all duration-300"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { name: 'Início', path: '/' },
                { name: 'Sobre', path: '/sobre' },
                { name: 'Preçário', path: '/precario' },
                { name: 'Galeria', path: '/galeria' },
                { name: 'FAQ', path: '/faq' },
                { name: 'Contactos', path: '/contactos' },
                { name: 'Agendar', path: '/agendar', highlight: true }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className={`text-sm transition-colors ${
                      link.highlight ? 'text-gold-400 hover:text-gold-300 font-medium' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contactos</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0" />
                <span>Centro Comercial do Liceu, Av. Dr. António Rodrigues Manito 53A Loja 5, 2900-058 Setúbal</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <div className="flex flex-col">
                  <span>265 118 216 (Fixo)</span>
                  <span>934 179 214 (Telemóvel)</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p>Terça - Sexta: 10h00 – 19h00</p>
                  <p>Sábado: 9h00 – 17h00</p>
                  <p className="text-gray-500 mt-1">Domingo e Segunda: Fechado</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/termos" className="text-sm text-gray-400 hover:text-white transition-colors">Termos e Condições</Link></li>
              <li><Link to="/privacidade" className="text-sm text-gray-400 hover:text-white transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/cookies" className="text-sm text-gray-400 hover:text-white transition-colors">Política de Cookies</Link></li>
              <li><Link to="/elogios" className="text-sm text-gray-400 hover:text-white transition-colors">Livro de Elogios</Link></li>
              <li>
                <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                  Livro de Reclamações <span className="text-[10px]">↗</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Barbearia Ebenezer. Todos os direitos reservados.
          </p>
          <div className="text-sm text-gray-600">
            Desenvolvido por <a href="https://azmar.pt" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300 transition-colors font-medium">AZMAR</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

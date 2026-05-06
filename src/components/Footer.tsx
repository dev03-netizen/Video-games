import { ShoppingBag, Mail, Phone, MapPin, Instagram, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="main-footer" className="bg-primary text-white pt-24 pb-12 overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-xl italic text-white shadow-lg shadow-accent/20">E</div>
              <span className="text-xl font-display font-bold tracking-tight text-white uppercase">
                ELECTRO<span className="text-accent-light">HUB</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs font-medium">
              Sua fonte definitiva para as tecnologias mais avançadas do sistema solar.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-secondary hover:bg-accent border border-border text-white rounded-xl transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-secondary hover:bg-accent border border-border text-white rounded-xl transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-secondary hover:bg-accent border border-border text-white rounded-xl transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-white">Categorias</h4>
            <ul className="space-y-4 text-muted text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-accent-light transition-colors">Smartphones</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">PC Gaming</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">Consoles</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">Jogos AAA</a></li>
            </ul>
          </div>
          
          {/* Policies */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-white">Suporte Técnico</h4>
            <ul className="space-y-4 text-muted text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-accent-light transition-colors">Rastreamento</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">Logística de Envio</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">Garantia Global</a></li>
              <li><a href="#" className="hover:text-accent-light transition-colors">Fale Conosco</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-white">Canais de Contato</h4>
            <ul className="space-y-6 text-muted text-sm font-medium">
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary rounded-lg border border-border">
                   <Phone size={14} className="text-accent-light" />
                </div>
                <span>+55 (11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary rounded-lg border border-border">
                   <Mail size={14} className="text-accent-light" />
                </div>
                <span className="text-xs">contato@electrohub.com.br</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary rounded-lg border border-border">
                   <MapPin size={14} className="text-accent-light" />
                </div>
                <span className="text-xs">Nexus Tower, São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-muted uppercase tracking-[0.2em]">
          <p>© 2024 ELECTROHUB CORP. SISTEMAS OPERACIONAIS ONLINE.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

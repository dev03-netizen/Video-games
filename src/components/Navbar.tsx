import { ShoppingBag, Search, Smartphone, Gamepad2, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav id="main-nav" className="sticky top-0 z-40 bg-primary/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-xl italic text-white">E</div>
            <span className="text-xl font-display font-bold tracking-tight uppercase text-white">
              ELECTRO<span className="text-accent-light">HUB</span>
            </span>
          </div>
          
          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-10">
            <a href="#celulares" className="text-sm font-bold text-muted hover:text-accent-light transition-colors uppercase tracking-widest">
              Smartphones
            </a>
            <a href="#consoles" className="text-sm font-bold text-white transition-colors uppercase tracking-widest">
              Consoles
            </a>
            <a href="#produtos" className="text-sm font-bold text-muted hover:text-accent-light transition-colors uppercase tracking-widest text-accent-light">
              Ofertas
            </a>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-6">
            <div className="relative hidden lg:block">
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="bg-secondary border-none rounded-full py-2 px-6 text-xs w-48 focus:ring-1 focus:ring-accent text-white placeholder:text-muted"
              />
            </div>
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary hover:bg-border transition-colors text-white">
              <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

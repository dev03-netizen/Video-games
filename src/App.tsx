/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, ShieldCheck, Zap, ArrowRight, Smartphone, Gamepad2, Laptop } from 'lucide-react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import { products } from './data';
import { Product } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'Tudo' | 'Smartphone' | 'Console' | 'Game'>('Tudo');

  const filteredProducts = activeCategory === 'Tudo' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="hero" className="relative h-[650px] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent z-10" />
            <div className="absolute right-0 top-0 w-2/3 h-full bg-accent/5 opacity-20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/4" />
            <img 
              src="https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1920" 
              alt="Tech Background" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <span className="text-accent-light font-black uppercase tracking-[0.3em] text-xs mb-6 block">
                Edição Limitada Disponível
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-8 leading-[0.9] tracking-tighter">
                PlayStation 5 <br /><span className="text-accent">Pro Edition</span>
              </h1>
              <p className="text-lg md:text-xl text-muted mb-12 leading-relaxed max-w-lg font-medium">
                Desempenho gráfico sem precedentes com Ray Tracing avançado e tecnologia de carregamento em microssegundos.
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <div className="text-4xl font-black text-white tracking-tight">R$ 6.999,00</div>
                <button className="btn-primary px-10 py-4 text-lg">
                  Comprar Agora
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Status / Features Info */}
        <section className="bg-secondary px-8 py-6 border-b border-border flex flex-col md:flex-row justify-between items-center text-[10px] text-muted uppercase tracking-widest font-black">
          <div className="flex flex-wrap gap-8 justify-center">
            <span className="flex items-center gap-2">
              <Zap size={14} className="text-accent-light" /> Entrega em 48h
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-accent-light" /> Garantia Estendida
            </span>
            <span className="flex items-center gap-2">
              <Smartphone size={14} className="text-accent-light" /> Suporte Premium
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] anim-pulse"></span>
            <span>Sistemas: Operacionais</span>
          </div>
        </section>

        {/* Global Catalog Filter */}
        <section id="produtos" className="py-24 bg-primary relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase italic">
                  Catálogo <span className="text-accent">Mundial</span>
                </h2>
                <p className="text-muted font-medium text-lg leading-relaxed">
                  Os hardwares mais avançados do planeta selecionados por especialistas em alta performance.
                </p>
              </div>
              
              <div className="flex bg-secondary p-1 border border-border rounded-xl">
                {(['Tudo', 'Smartphone', 'Console', 'Game'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-3 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all ${
                      activeCategory === cat 
                        ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                        : 'text-muted hover:text-white'
                    }`}
                  >
                    {cat === 'Tudo' ? 'Tudo' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onSelect={handleSelectProduct} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Tech Newsletter */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden bg-secondary border border-border shadow-2xl rounded-[2.5rem] p-12 md:p-24 text-center">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_70%)] opacity-5 pointer-events-none" />
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase italic">
                  Entre no <span className="text-accent">Loop</span>
                </h2>
                <p className="text-muted text-lg mb-12 font-medium leading-relaxed">
                  Não perca o próximo grande lançamento. Receba especificações técnicas exclusivas e acesso antecipado a pré-vendas.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 bg-primary/50 p-2 rounded-2xl border border-border">
                  <input 
                    type="email" 
                    placeholder="tecnologia@exemplo.com" 
                    className="flex-grow bg-transparent border-none rounded-xl px-6 py-4 text-white focus:outline-none font-medium"
                  />
                  <button className="bg-accent text-white font-black px-10 py-4 rounded-xl hover:bg-accent-hover transition-all uppercase tracking-widest text-xs">
                    Inscrever-se
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works / Delivery Info */}
        <section id="envio" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Logística Simplificada</h2>
              <p className="text-gray-500 max-w-2xl mx-auto font-medium">Saiba como cuidamos de cada etapa até a tecnologia chegar na sua porta.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg text-accent mb-6">
                  <Zap size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">Pedido Aprovado</h3>
                <p className="text-gray-500 text-sm">Assim que o pagamento é confirmado, nosso sistema automático inicia a reserva em nosso estoque central.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg text-accent mb-6">
                  <Smartphone size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">Embalagem Premium</h3>
                <p className="text-gray-500 text-sm">Utilizamos embalagens reforçadas e lacres de segurança para garantir que seu equipamento chegue intacto.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg text-accent mb-6">
                  <Truck size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">Distribuição Inteligente</h3>
                <p className="text-gray-500 text-sm">Nossos parceiros logísticos utilizam rotas inteligentes para reduzir os prazos de entrega em até 40%.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}


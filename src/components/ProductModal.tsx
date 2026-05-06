import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { X, Check, Truck, CreditCard, ShieldCheck } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="product-modal-root" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/90 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-secondary w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl flex flex-col md:flex-row border border-border"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-primary/50 hover:bg-primary text-white rounded-full border border-border transition-all"
            >
              <X size={24} />
            </button>
            
            <div className="w-full md:w-1/2 p-4 md:p-8 flex items-center justify-center bg-primary/20">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[300px] md:max-h-[500px] w-auto object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="w-full md:w-1/2 p-8 flex flex-col">
              <div className="mb-6">
                <span className="text-xs font-bold text-accent-light uppercase tracking-widest mb-2 block">
                  {product.category}
                </span>
                <h2 className="text-3xl font-display font-black text-white mb-2 leading-tight">
                  {product.name}
                </h2>
                <p className="text-2xl font-black text-accent-light mb-4">
                  R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-muted leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>
              
              <div className="mb-8 p-6 bg-primary/40 rounded-2xl border border-border">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 opacity-50">
                  Especificações Técnicas
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto space-y-4">
                <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20">
                  <div className="flex items-start gap-3">
                    <Truck className="text-accent-light mt-1" size={20} />
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">Logística de Envio</h4>
                      <p className="text-xs text-muted leading-normal">
                        {product.shippingInfo}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[10px] text-muted font-bold uppercase tracking-wider">
                    <CreditCard size={14} className="text-accent-light" /> 12x Sem Juros
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-muted font-bold uppercase tracking-wider">
                    <ShieldCheck size={14} className="text-accent-light" /> Garantia Global
                  </div>
                </div>
                
                <button
                  id="btn-buy-now"
                  className="w-full py-4 bg-accent text-white rounded-2xl font-black text-lg hover:bg-accent-hover transition-all transform hover:shadow-xl hover:shadow-accent/20 active:scale-[0.98]"
                >
                  Confirmar Compra
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
